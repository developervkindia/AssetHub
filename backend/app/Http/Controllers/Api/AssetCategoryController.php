<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAssetCategoryRequest;
use App\Http\Requests\UpdateAssetCategoryRequest;
use App\Models\AssetCategory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

class AssetCategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $this->authorize('view categories');

        $categories = AssetCategory::orderBy('name')->get();

        return response()->json($categories);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreAssetCategoryRequest $request): JsonResponse
    {
        $this->authorize('create categories');

        $category = AssetCategory::create($request->validated());

        return response()->json($category, Response::HTTP_CREATED);
    }

    /**
     * Display the specified resource.
     */
    public function show(AssetCategory $category): JsonResponse
    {
        $this->authorize('view categories');

        return response()->json($category);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateAssetCategoryRequest $request, AssetCategory $category): JsonResponse
    {
        $this->authorize('edit categories');

        $category->update($request->validated());

        return response()->json($category);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(AssetCategory $category): JsonResponse
    {
        $this->authorize('delete categories');

        $category->delete();

        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}
