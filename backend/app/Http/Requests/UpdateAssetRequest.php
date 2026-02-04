<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAssetRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $asset = $this->route('asset');

        return [
            'asset_name' => ['required', 'string', 'max:255'],
            'serial_number' => ['required', 'string', 'max:255', Rule::unique('assets', 'serial_number')->ignore($asset)],
            'category_id' => ['required', 'integer', 'exists:asset_categories,id'],
            'purchase_type' => ['nullable', 'string', Rule::in(['purchase', 'rent'])],
            'purchase_date' => ['nullable', 'date'],
            'price' => ['nullable', 'numeric', 'min:0'],
            'condition' => ['nullable', 'string', Rule::in(['new', 'good', 'repair', 'damaged'])],
            'status' => ['nullable', 'string', Rule::in(['available', 'assigned', 'maintenance'])],
            'notes' => ['nullable', 'string'],
            'vendor_name' => ['required_if:purchase_type,rent', 'nullable', 'string', 'max:255'],
            'vendor_contact' => ['required_if:purchase_type,rent', 'nullable', 'string', 'max:255'],
            'vendor_address' => ['required_if:purchase_type,rent', 'nullable', 'string'],
        ];
    }
}
