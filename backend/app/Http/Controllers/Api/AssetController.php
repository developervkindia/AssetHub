<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAssetRequest;
use App\Http\Requests\UpdateAssetRequest;
use App\Models\Asset;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

class AssetController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $this->authorize('view assets');

        $assets = Asset::with('category')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($assets);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreAssetRequest $request): JsonResponse
    {
        $this->authorize('create assets');
        $data = $request->validated();
        
        // Set defaults if not provided
        $data['condition'] = $data['condition'] ?? 'new';
        $data['status'] = $data['status'] ?? 'available';
        $data['purchase_type'] = $data['purchase_type'] ?? 'purchase';
        
        // Clear vendor fields if purchase_type is purchase
        if ($data['purchase_type'] === 'purchase') {
            $data['vendor_name'] = null;
            $data['vendor_contact'] = null;
            $data['vendor_address'] = null;
        }

        $asset = Asset::create($data);
        $asset->load('category');

        return response()->json($asset, Response::HTTP_CREATED);
    }

    /**
     * Display the specified resource.
     */
    public function show(Asset $asset): JsonResponse
    {
        $this->authorize('view assets');
        $asset->load('category');

        return response()->json($asset);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateAssetRequest $request, Asset $asset): JsonResponse
    {
        $this->authorize('edit assets');
        $data = $request->validated();
        
        // Clear vendor fields if purchase_type is purchase
        if (isset($data['purchase_type']) && $data['purchase_type'] === 'purchase') {
            $data['vendor_name'] = null;
            $data['vendor_contact'] = null;
            $data['vendor_address'] = null;
        }
        
        $asset->update($data);
        $asset->load('category');

        return response()->json($asset);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Asset $asset): JsonResponse
    {
        $this->authorize('delete assets');

        $asset->delete();

        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}
