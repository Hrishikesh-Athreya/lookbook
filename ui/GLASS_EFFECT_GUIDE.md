# Glass Effect Implementation Guide

This guide explains how to apply the glass effect throughout the ModelAI application.

## Components Created

### 1. `src/components/ui/glass-effect.tsx`

Main glass effect components:

- `GlassEffect` - Base wrapper component
- `GlassCard` - Card with glass effect
- `GlassButton` - Button with glass effect
- `GlassDock` - Icon dock with glass effect
- `GlassFilter` - Required SVG filter (must be in DOM)

### 2. `src/lib/utils.ts`

Utility function for className merging (from Shadcn UI):

```typescript
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## Usage Pattern

### Step 1: Add GlassFilter to App.tsx

```tsx
import { GlassFilter } from "./components/ui/glass-effect";

function App() {
  return (
    <Router>
      <GlassFilter /> {/* Add this once at root level */}
      <Routes>{/* routes */}</Routes>
    </Router>
  );
}
```

### Step 2: Replace Components

#### Replace Card with GlassCard

**Before:**

```tsx
<Card className="p-6">
  <CardContent>{content}</CardContent>
</Card>
```

**After:**

```tsx
<GlassCard className="p-6">{content}</GlassCard>
```

#### Replace Button with GlassButton

**Before:**

```tsx
<Button onClick={handleClick} className="px-6 py-3">
  Click Me
</Button>
```

**After:**

```tsx
<GlassButton onClick={handleClick} className="px-6 py-3">
  Click Me
</GlassButton>
```

### Step 3: Update Imports

```tsx
// Remove old imports
- import { Card, CardContent } from "../components/ui/Card";
- import { Button } from "../components/ui/Button";

// Add new imports
+ import { GlassCard, GlassButton } from "../components/ui/glass-effect";
```

## Pages to Update

### High Priority (User-facing flow):

1. ✅ **TierSelectionPage** - Updated with glass cards and buttons
2. **ModelSelectionPageNew** - Model cards should use GlassCard
3. **ProductUploadPageNew** - Upload areas and buttons
4. **PosterDesignPage** - Design cards and controls
5. **GeneratingPage** - Image grid and modal

### Medium Priority:

6. **HomePage** - Hero section and CTA buttons
7. **CampaignDashboardPage** - Campaign cards
8. **ModelMarketplacePage** - Model cards

### Low Priority:

9. **AssetLibraryPage** - Asset cards
10. **RoyaltyDashboardPage** - Dashboard cards

## Example: ModelSelectionPageNew Update

### Before:

```tsx
<Card className="overflow-hidden hover:shadow-xl transition-shadow">
  <CardContent className="p-0">
    <img src={model.image} alt={model.name} />
    <div className="p-4">
      <h3>{model.name}</h3>
      <Button onClick={() => selectModel(model)}>Select Model</Button>
    </div>
  </CardContent>
</Card>
```

### After:

```tsx
<GlassCard className="overflow-hidden hover:shadow-xl transition-shadow p-0">
  <img src={model.image} alt={model.name} />
  <div className="p-4">
    <h3>{model.name}</h3>
    <GlassButton onClick={() => selectModel(model)}>Select Model</GlassButton>
  </div>
</GlassCard>
```

## Styling Tips

### 1. Background Colors

Glass effect works best with semi-transparent backgrounds:

```tsx
<GlassCard className="bg-white/30">
  {" "}
  {/* 30% opacity */}
  {content}
</GlassCard>
```

### 2. Text Colors

Use darker text colors for better contrast:

```tsx
<p className="text-gray-800">Dark text on glass</p>
<h2 className="text-gray-900 font-bold">Darker for headings</h2>
```

### 3. Hover Effects

Glass components already have built-in hover transitions:

```tsx
<GlassButton className="hover:scale-105 hover:shadow-2xl">Hover Me</GlassButton>
```

### 4. Selected State

For selected cards:

```tsx
<GlassCard
  className={`
    ${isSelected ? "ring-4 ring-purple-500 scale-105" : ""}
  `}
>
  {content}
</GlassCard>
```

## Advanced: Custom Glass Components

Create specialized glass components for your needs:

```tsx
// src/components/ui/glass-modal.tsx
import { GlassEffect } from "./glass-effect";

export const GlassModal = ({ children, onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <GlassEffect className="max-w-2xl w-full mx-4 rounded-2xl">
      <div className="p-8">{children}</div>
    </GlassEffect>
  </div>
);
```

## Background Gradients

The glass effect looks best on gradient backgrounds. Current pages use:

```tsx
<div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
  {/* Page content */}
</div>
```

Consider variations:

- `from-blue-50 via-white to-purple-50` - Cooler tone
- `from-pink-50 via-white to-orange-50` - Warmer tone
- `from-indigo-50 via-white to-cyan-50` - Modern tech feel

## Aceternity UI Integration

The glass effect complements Aceternity UI components:

1. **Spotlight Effect** - Use with glass cards
2. **Animated Gradient** - Behind glass elements
3. **Particle Effects** - Subtle background animations
4. **Text Reveal** - For headings with glass cards

## Shadcn UI Integration

Glass effects work seamlessly with Shadcn components:

1. **Dialog** - Wrap in GlassEffect
2. **Dropdown Menu** - Add glass backdrop
3. **Popover** - Glass styling
4. **Toast** - Glass notifications

## Performance Notes

1. **SVG Filter** - Only one GlassFilter needed per app (in App.tsx)
2. **Backdrop Filter** - Uses CSS backdrop-filter (GPU accelerated)
3. **Transitions** - Uses cubic-bezier for smooth animations
4. **Transform** - Hardware accelerated with transform property

## Browser Support

Glass effect uses:

- `backdrop-filter` - Supported in all modern browsers
- `filter: url()` - Wide support for SVG filters
- `box-shadow` - Universal support

Fallback: On unsupported browsers, cards will have solid white background.

## Next Steps

1. Update all campaign flow pages (highest priority)
2. Add glass effect to modals and dropdowns
3. Create glass variants for notifications
4. Add glass effect to navigation components
5. Implement glass effect in dashboard cards

## Resources

- Aceternity UI: https://ui.aceternity.com/components
- Shadcn UI: https://ui.shadcn.com/docs/components
- Glass Effect Reference: The liquid-glass.tsx component provided
