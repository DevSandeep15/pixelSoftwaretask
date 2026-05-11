# PixelSoftware Premium Dashboard

A high-performance, visually stunning React Native Dashboard application featuring a premium collapsible header with SVG-based curved transitions.

## 🚀 Getting Started

### Prerequisites
- Node.js (>= 22.11.0)
- React Native Development Environment (Android Studio / Xcode)

### Installation
1. Clone the repository:
   ```sh
   git clone <repository-link>
   cd pixelSoftware
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Run on Android:
   ```sh
   npx react-native run-android
   ```
4. Run on iOS:
   ```sh
   npx react-native run-ios
   ```

## 📚 Libraries Used
- **UI Framework**: React Native
- **Styling & Layout**: 
  - `react-native-size-matters`: For responsive scaling across all device sizes.
  - `react-native-linear-gradient`: For premium background aesthetics.
- **Graphics**: 
  - `react-native-svg`: For the custom convex arch transition.
  - `lucide-react-native`: For consistent, high-quality iconography.
- **Data & Performance**:
  - `@tanstack/react-query`: Advanced server-state management and caching.
  - `@shopify/flash-list`: High-performance list rendering.
- **Safe Area**: `react-native-safe-area-context`

## 🛠️ Approach Explanation

### 1. Visual Excellence (SVG Arch)
To achieve the "perfect curve" transition requested, I moved away from standard CSS border-radii and implemented a custom **SVG-based convex arch**. This arch is synchronized with the scroll position, fading and shrinking as the header collapses to reveal a clean, white transaction list.

### 2. Performance Optimization
- **FlashList & Chunking**: The transaction list is optimized to render in chunks of 5 items, preventing heavy memory usage and ensuring smooth scrolling on low-tier devices.
- **Memoization**: All list items (`TransactionItem`) and complex header components are memoized using `React.memo` and `useCallback` to prevent unnecessary re-renders.
- **TanStack Query**: Swapped Redux for TanStack Query to handle API state, resulting in a cleaner architecture with automatic caching and background refetching.

### 3. Responsive Design System
Used `react-native-size-matters` to define a global scaling system (`s`, `vs`, `ms`). This ensures that margins, paddings, fonts, and even hitSlop areas scale proportionally whether the app is running on a small phone or a large tablet.

### 4. Interactive UX
Implemented a persistent toggle mechanism. When the header collapses, a fixed arrow fades in at the top, allowing the user to easily expand the dashboard back to its full view at any time.

## 🔗 Repository
- **Git Link**: [https://github.com/sai/pixelSoftware](https://github.com/sai/pixelSoftware) (Placeholder - Replace with actual remote)

---
Developed with focus on **Aesthetics**, **Performance**, and **Code Quality**.
