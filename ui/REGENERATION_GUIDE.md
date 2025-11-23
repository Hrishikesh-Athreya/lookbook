# Image Regeneration Feature

## Overview

Users can now regenerate individual images with custom text prompts after the initial campaign generation is complete. This allows for fine-tuning specific images without regenerating the entire campaign.

## User Flow

1. **Complete Campaign Generation**: User goes through the campaign creation flow and generates initial images
2. **View Results**: On the GeneratingPage, once generation is complete, all images are displayed in a grid
3. **Hover Over Image**: Hovering over any image reveals two buttons:
   - **Download**: Download the individual image
   - **Regenerate**: Open the regeneration modal
4. **Enter Prompt**: User describes desired changes in natural language
5. **Regenerate**: System calls FLUX.2 API with the custom prompt to create a modified version
6. **Success**: The specific image is replaced with the new version

## Technical Implementation

### Frontend (`src/pages/GeneratingPage.tsx`)

- **State Management**:

  - `selectedImageIndex`: Tracks which image is being regenerated
  - `regeneratePrompt`: Stores the user's custom prompt
  - `isRegenerating`: Loading state during API call
  - `regenerateSuccess`: Shows success banner after regeneration

- **Modal**: AnimatePresence-powered modal with:
  - Textarea for custom prompt
  - Helpful tips for writing effective prompts
  - Loading state with spinning icon
  - Cancel/Regenerate buttons

### Backend API (`backend/app/routers/generation.py`)

**Endpoint**: `POST /api/generation/regenerate`

**Request Body**:

```json
{
  "asset_id": 123,
  "prompt": "Make the lighting warmer, change background to urban setting",
  "campaign_id": 456
}
```

**Response**:

```json
{
  "success": true,
  "message": "Image regenerated successfully",
  "asset_id": 123,
  "new_image_url": "https://fal.ai/files/...",
  "seed": 42
}
```

### FLUX.2 Integration (`backend/app/services/flux_service.py`)

The `regenerate_with_prompt` method uses FLUX.2's image-to-image capability:

- **Input**: Original image URL + custom prompt
- **Strength**: 0.75 (moderate changes while preserving composition)
- **Model**: `fal-ai/flux/schnell` (fast, high-quality)
- **Output**: New image URL with modifications applied

## Prompt Guidelines

Good prompts are:

- **Specific**: "Warmer lighting with softer shadows" vs "Better lighting"
- **Descriptive**: Include mood, atmosphere, colors, styling
- **Focused**: One or two main changes rather than complete reimagining
- **Visual**: Describe what you see, not what you want the AI to "think"

### Example Prompts

✅ **Good**:

- "Make the lighting warmer and more golden, softer shadows, sunset atmosphere"
- "Change background to modern urban setting with city buildings"
- "More dynamic pose, model looking at camera, confident expression"
- "Increase saturation, more vibrant colors, summer mood"

❌ **Less Effective**:

- "Make it better"
- "More professional"
- "Fix the image"
- "Completely different style"

## API Integration

### Using with Real Database

When integrating with a real database that stores asset IDs:

```typescript
const result = await fluxService.regenerateImage(
  imageAssetIds[selectedImageIndex], // Asset ID from database
  regeneratePrompt,
  currentCampaign.id
);

// Update image in state
setGeneratedImages((prev) => {
  const newImages = [...prev];
  newImages[selectedImageIndex] = result.new_image_url;
  return newImages;
});
```

### Backend Service Call

The backend uses the FluxService to handle the actual regeneration:

```python
result = await flux_service.regenerate_with_prompt(
    original_image_url=asset.image_url,
    custom_prompt=request.prompt,
    strength=0.75,  # How much to change (0.0-1.0)
    image_size="square_hd",
    num_inference_steps=28,
    guidance_scale=3.5
)
```

## Configuration

### Strength Parameter

The `strength` parameter (0.0 - 1.0) controls how much the image changes:

- **0.1 - 0.3**: Minor adjustments (lighting, color grading)
- **0.5 - 0.7**: Moderate changes (pose, background elements)
- **0.8 - 1.0**: Major changes (almost new composition)

**Default**: 0.75 - Good balance between preserving original and applying changes

### Image Size

Currently set to `square_hd` for consistency. Can be configured per tier:

- `square_hd`: 1024x1024 (default)
- `landscape_4_3`: 1152x896
- `landscape_16_9`: 1344x768
- `portrait_4_3`: 896x1152
- `portrait_16_9`: 768x1344

## Cost Considerations

Each regeneration is a new fal.ai API call:

- **Cost per regeneration**: ~$0.025 (FLUX.2 schnell)
- **Consider**: Adding usage limits or charging for regenerations
- **Optimization**: Cache common modifications

## Future Enhancements

1. **Batch Regeneration**: Apply same prompt to multiple images
2. **Regeneration History**: Track and revert to previous versions
3. **Prompt Templates**: Pre-made prompts for common adjustments
4. **A/B Comparison**: Show original vs regenerated side-by-side
5. **Advanced Controls**: Adjust strength, guidance scale, steps
6. **Region-Based Editing**: Regenerate only specific parts (inpainting)

## Error Handling

The system handles several error cases:

- **Asset not found**: Returns 404
- **Campaign not found**: Returns 404
- **Generation failed**: Returns 500 with error message
- **Network errors**: Shows user-friendly alert

## Testing

To test regeneration locally:

1. Complete a campaign generation flow
2. Click "Regenerate" on any generated image
3. Enter a prompt like: "Warmer lighting, golden hour, softer shadows"
4. Click "Regenerate" and wait for the loading state
5. Verify the success banner appears
6. Check that the specific image was updated

## Production Checklist

- [ ] Configure fal.ai API key in backend `.env`
- [ ] Set up database schema for asset tracking
- [ ] Implement image asset ID mapping
- [ ] Add usage tracking/limits
- [ ] Configure error monitoring
- [ ] Test with real FLUX.2 API
- [ ] Set up image storage/CDN
- [ ] Add user feedback collection
- [ ] Monitor API costs
- [ ] Implement rate limiting

---

**Note**: The current implementation uses simulated regeneration with Unsplash placeholders. To enable real regeneration, ensure the fal.ai API key is configured and the FluxService is properly integrated.
