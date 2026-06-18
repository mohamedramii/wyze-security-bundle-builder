import { LayoutProvider } from './context/LayoutContext';
import { SystemProvider } from './context/SystemContext';
import { useLayoutMode } from './context/useLayoutMode';
import { Builder } from './components/Builder';
import { ReviewPanel } from './components/ReviewPanel';

function AppContent() {
  const { isHorizontal, toggleLayoutMode } = useLayoutMode();

  return (
    <div className="relative min-h-screen bg-white text-wyze-ink">
      <button
        type="button"
        onClick={toggleLayoutMode}
        className="absolute left-3 top-3 z-20 rounded border border-wyze-purple bg-white px-3 py-1.5 text-sm font-semibold text-wyze-purple shadow-sm transition-colors hover:bg-wyze-purple hover:text-white"
      >
        {isHorizontal ? 'Vertical' : 'Horizontal'}
      </button>

      <main className={`mx-auto w-full py-0 lg:py-12 ${isHorizontal ? 'lg:w-[1213px]' : 'lg:w-[1196px]'}`}>
        <h1 className="px-0 pb-[21px] pt-[30px] text-center text-[29px] font-bold leading-none tracking-[-0.01em] lg:hidden">
          Let&rsquo;s get started!
        </h1>
        <div
          className={`grid grid-cols-1 gap-0 lg:gap-5 ${
            isHorizontal ? 'lg:flex lg:flex-col' : 'lg:grid-cols-[minmax(0,768px)_399px] lg:items-start'
          }`}
        >
          <Builder />
          <div className={isHorizontal ? '' : 'lg:sticky lg:top-10'}>
            <ReviewPanel />
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <LayoutProvider>
      <SystemProvider>
        <AppContent />
      </SystemProvider>
    </LayoutProvider>
  );
}

export default App;
