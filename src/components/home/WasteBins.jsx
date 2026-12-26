import WasteBin from "./WasteBin";

export default function WasteBins({
  bins,
  hoveredBinId,
  depositingBinId,
  shakingBinId,
  hasActiveSelection,
  onSelectBin,
  registerBinRef,
}) {
  return (
    <div className="waste-bins-grid">
      <div className="row g-2 g-sm-3 g-lg-4 justify-content-center">
        {bins.map((bin) => (
          <div className="col-6 col-md-6 col-lg-3 d-flex" key={bin.id}>
            <WasteBin
              bin={bin}
              isHovered={hoveredBinId === bin.id}
              isDepositing={depositingBinId === bin.id}
              isShaking={shakingBinId === bin.id}
              hasActiveSelection={hasActiveSelection}
              onSelectBin={onSelectBin}
              registerRef={registerBinRef}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
