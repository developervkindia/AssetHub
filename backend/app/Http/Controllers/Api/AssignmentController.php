<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AssignAssignmentRequest;
use App\Http\Requests\ReturnAssignmentRequest;
use App\Models\Assignment;
use App\Models\Asset;
use App\Models\Employee;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;

class AssignmentController extends Controller
{
    /**
     * Display a listing of all assignments (history).
     */
    public function index(): JsonResponse
    {
        $this->authorize('view assignments');

        $assignments = Assignment::with(['asset.category', 'employee'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($assignments);
    }

    /**
     * Assign an asset to an employee.
     */
    public function assign(AssignAssignmentRequest $request): JsonResponse
    {
        $this->authorize('create assignments');
        $validated = $request->validated();
        $assetId = $validated['asset_id'];
        $employeeId = $validated['employee_id'];

        // Load asset and employee
        $asset = Asset::findOrFail($assetId);
        $employee = Employee::findOrFail($employeeId);

        // Validate asset status
        if ($asset->status !== 'available') {
            return response()->json([
                'message' => 'Asset is not available for assignment.',
                'errors' => [
                    'asset_id' => ['Asset status must be "available" to assign. Current status: ' . $asset->status],
                ],
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Validate employee status
        if ($employee->status !== 'active') {
            return response()->json([
                'message' => 'Employee is not active.',
                'errors' => [
                    'employee_id' => ['Employee must be active to receive an assignment. Current status: ' . $employee->status],
                ],
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Check for existing active assignment for this asset
        $existingAssignment = Assignment::where('asset_id', $assetId)
            ->whereNull('returned_at')
            ->first();

        if ($existingAssignment) {
            return response()->json([
                'message' => 'Asset already has an active assignment.',
                'errors' => [
                    'asset_id' => ['This asset is already assigned to another employee.'],
                ],
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Create assignment and update asset status in a transaction
        try {
            DB::beginTransaction();

            $assignment = Assignment::create([
                'asset_id' => $assetId,
                'employee_id' => $employeeId,
                'assigned_at' => now(),
                'remarks' => $validated['remarks'] ?? null,
            ]);

            $asset->update(['status' => 'assigned']);

            DB::commit();

            $assignment->load(['asset.category', 'employee']);

            return response()->json($assignment, Response::HTTP_CREATED);
        } catch (\Exception $e) {
            DB::rollBack();
            
            return response()->json([
                'message' => 'Failed to create assignment.',
                'error' => $e->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Return an assigned asset.
     */
    public function return(ReturnAssignmentRequest $request): JsonResponse
    {
        $this->authorize('return assignments');
        $validated = $request->validated();
        $assignmentId = $validated['assignment_id'];

        $assignment = Assignment::with('asset')->findOrFail($assignmentId);

        // Validate assignment is active
        if ($assignment->returned_at !== null) {
            return response()->json([
                'message' => 'Assignment has already been returned.',
                'errors' => [
                    'assignment_id' => ['This assignment was already returned on ' . $assignment->returned_at->format('Y-m-d H:i:s')],
                ],
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Update assignment and asset status in a transaction
        try {
            DB::beginTransaction();

            $updateData = [
                'returned_at' => now(),
            ];

            // Only update remarks if explicitly provided
            if (array_key_exists('remarks', $validated)) {
                $updateData['remarks'] = $validated['remarks'];
            }

            $assignment->update($updateData);

            $assignment->asset->update(['status' => 'available']);

            DB::commit();

            $assignment->load(['asset.category', 'employee']);

            return response()->json($assignment);
        } catch (\Exception $e) {
            DB::rollBack();
            
            return response()->json([
                'message' => 'Failed to return assignment.',
                'error' => $e->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
