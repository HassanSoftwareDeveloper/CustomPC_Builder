import Button from "../../components/ui/Button";
<<<<<<< HEAD
import Icon from "../../components/ui/Icon";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

function SummaryPanel({ parts, total, issues, isComplete, onAddBuild }) {
  const hasIssues = issues.length > 0;

  return (
<<<<<<< HEAD
    <aside className="builder-summary overflow-hidden rounded-2xl border border-border bg-white lg:sticky lg:top-24">
      <div className="builder-summary__header px-5 py-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-lime-300">LIVE BUILD</p>
            <h2 className="mt-1 text-xl font-black text-white">Your build</h2>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lime-300"><Icon name="cpu" className="h-5 w-5" /></span>
        </div>
        <p className="mt-3 text-xs text-white/65">{parts.length} {parts.length === 1 ? "component" : "components"} added</p>
      </div>

      <div className="p-5">
        {parts.length === 0 ? (
          <div className="builder-summary__empty rounded-xl border border-dashed border-border px-4 py-6 text-center">
            <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon name="box" className="h-5 w-5" /></span>
            <p className="mt-3 text-sm font-bold text-ink">Your parts will appear here</p>
            <p className="mt-1 text-xs leading-5 text-muted">Choose a component to start your build.</p>
          </div>
        ) : (
          <ul className="builder-summary__parts flex flex-col gap-3">
            {parts.map((part) => (
              <li key={part.id} className="flex items-start justify-between gap-3">
                <span className="min-w-0"><span className="block text-[9px] font-extrabold uppercase tracking-[.12em] text-primary">{part.category}</span><span className="mt-0.5 block text-xs font-bold leading-5 text-ink">{part.name}</span></span>
                <span className="shrink-0 pt-3 text-xs font-bold text-ink">Rs {part.price.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="builder-summary__total mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
          <span><span className="block text-[10px] font-extrabold uppercase tracking-[.14em] text-muted">Estimated total</span><span className="mt-1 block text-[10px] text-muted">Component prices</span></span>
          <span className="text-xl font-black tracking-tight text-ink">Rs {total.toLocaleString()}</span>
        </div>

        {hasIssues ? (
          <div className="mt-4 flex gap-2.5 rounded-xl border border-danger/20 bg-danger/5 p-3 text-danger"><Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0" /><div className="space-y-1.5">{issues.map((issue) => <p key={issue} className="text-xs font-semibold leading-5">{issue}</p>)}</div></div>
        ) : parts.length > 1 ? (
          <p className="mt-4 flex items-center gap-2 rounded-xl border border-primary/15 bg-primary/5 px-3 py-2.5 text-xs font-bold text-primary"><Icon name="check" className="h-4 w-4" />No compatibility problems found.</p>
        ) : (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-bg px-3 py-2.5 text-xs font-semibold text-muted"><Icon name="shield" className="h-4 w-4 text-primary" />Compatibility check updates as you add parts.</p>
        )}

        <Button onClick={onAddBuild} disabled={!isComplete || hasIssues} className="mt-4 w-full rounded-xl py-3">
          Add build to cart <Icon name="arrow" className="h-4 w-4" />
        </Button>
        {!isComplete && <p className="mt-2 text-center text-[10px] leading-4 text-muted">Select all {parts.length === 0 ? "6 components" : "remaining components"} to add the build to cart.</p>}
      </div>
=======
    <aside className="glass-panel flex flex-col gap-4 rounded-2xl p-5">
      <h2 className="text-xl font-black text-ink">Your build</h2>

      {parts.length === 0 && (
        <p className="text-sm text-muted">No parts chosen yet.</p>
      )}

      <ul className="flex flex-col gap-2">
        {parts.map((part) => (
          <li key={part.id} className="flex justify-between text-sm">
            <span className="text-ink">{part.name}</span>
            <span className="text-muted">Rs {part.price.toLocaleString()}</span>
          </li>
        ))}
      </ul>

      <div className="flex justify-between border-t border-border pt-4 text-lg font-bold text-ink">
        <span>Total</span>
        <span>Rs {total.toLocaleString()}</span>
      </div>

      {hasIssues &&
        issues.map((issue) => (
          <p
            key={issue}
            className="rounded-lg border border-danger px-3 py-2 text-sm text-danger"
          >
            {issue}
          </p>
        ))}

      {!hasIssues && parts.length > 1 && (
        <p className="text-sm text-muted">No compatibility problems found.</p>
      )}

      <Button onClick={onAddBuild} disabled={!isComplete || hasIssues}>
        Add build to cart
      </Button>
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    </aside>
  );
}

export default SummaryPanel;
