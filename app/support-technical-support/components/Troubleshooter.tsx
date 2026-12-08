"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";
import { CHECKS, PROBLEMS, RESULTS, SERVICES, STEPS, type ServiceId } from "./troubleshooter-data";

function Choices({ name, options, value, onChange }: {
  name: string;
  options: { value: string; label: string }[];
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="opts">
      {options.map((o) => (
        <label key={o.value} className={value === o.value ? "sel" : undefined}>
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
          {o.label}
        </label>
      ))}
    </div>
  );
}

export default function Troubleshooter({ initialService }: { initialService?: ServiceId }) {
  const [step, setStep] = useState(initialService ? 1 : 0);
  const [service, setService] = useState<ServiceId | null>(initialService ?? null);
  const [problem, setProblem] = useState<string | null>(null);
  const [tried, setTried] = useState<boolean[]>([]);
  const [result, setResult] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    // Move focus to the new question on step change (not on first render).
    if (mounted.current) headingRef.current?.focus();
    mounted.current = true;
  }, [step]);

  const checks = service ? CHECKS[service] : [];
  const serviceLabel = SERVICES.find((s) => s.id === service)?.label ?? "";
  const triedTitles = checks.filter((_, i) => tried[i]).map((c) => c.title);

  const chooseService = (id: ServiceId) => {
    setService(id);
    setProblem(null);
    setTried([]);
  };

  const canNext = [service !== null, problem !== null, true, result !== null][step] ?? false;
  const go = (to: number) => { setCopied(false); setStep(to); };
  const restart = () => { setService(null); setProblem(null); setTried([]); setResult(null); go(0); };

  const summary = [
    `Service: ${serviceLabel}`,
    `Problem: ${problem}`,
    `Checks tried: ${triedTitles.length ? triedTitles.join("; ") : "none"}`,
    `Result: ${result !== null ? RESULTS[result] : ""}`,
  ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  let title = "";
  let hint: ReactNode = null;
  let body: ReactNode = null;

  if (step === 0) {
    title = "Which service has the problem?";
    hint = "Choose one — or “Not sure”.";
    body = (
      <Choices name="ts-service" value={service} onChange={(v) => chooseService(v as ServiceId)}
        options={SERVICES.map((s) => ({ value: s.id, label: s.label }))} />
    );
  } else if (step === 1 && service) {
    title = "What’s happening?";
    hint = `${serviceLabel} — pick the closest match.`;
    body = <Choices name="ts-problem" value={problem} onChange={setProblem} options={PROBLEMS[service].map((p) => ({ value: p, label: p }))} />;
  } else if (step === 2) {
    title = "Try these safe checks";
    hint = "Tick what you’ve tried. Skip anything you’re not comfortable with.";
    body = (
      <ul className="chk">
        {checks.map((c, i) => (
          <li key={c.title} className={tried[i] ? "done" : undefined}>
            <label>
              <input type="checkbox" checked={!!tried[i]}
                onChange={() => setTried((t) => checks.map((_, j) => (j === i ? !t[j] : !!t[j])))} />
              <div>
                <b>{c.title}</b>
                <span>{c.text}</span>
                {c.warning && <p className="warn"><Icon name="alert" size={14} /> {c.warning}</p>}
              </div>
            </label>
          </li>
        ))}
      </ul>
    );
  } else if (step === 3) {
    title = "Did that fix it?";
    hint = "Be honest — “partly” is a useful answer too.";
    body = (
      <Choices name="ts-result" value={result === null ? null : String(result)} onChange={(v) => setResult(Number(v))}
        options={RESULTS.map((r, i) => ({ value: String(i), label: r }))} />
    );
  } else if (step === 4 && result === 0) {
    title = "Great — you’re back up and running";
    hint = "If it happens again, come back here or check for known problems in your area.";
    body = (
      <div className="done-box">
        <Icon name="checkCircle" size={28} />
        <p>Nothing you entered here has been saved or sent.</p>
      </div>
    );
  } else if (step === 4) {
    title = "Let’s get you to a person";
    hint = "Here’s a summary of what you’ve told us. Copy it into your message so you don’t have to repeat yourself.";
    body = (
      <>
        <dl className="sum">
          <dt>Service</dt><dd>{serviceLabel}</dd>
          <dt>Problem</dt><dd>{problem}</dd>
          <dt>Checks tried</dt><dd>{triedTitles.length ? triedTitles.join(", ") : "None yet"}</dd>
          <dt>Result</dt><dd>{result !== null && RESULTS[result]}</dd>
        </dl>
        <div className="sum-acts">
          <button type="button" className="btn lt" onClick={copy}><Icon name="copy" size={15} /> Copy summary</button>
          <Link className="btn pk" href="/contact">Contact Support <Icon name="chevronRight" size={16} /></Link>
          <span className="cp" aria-live="polite">{copied ? "Copied to clipboard" : ""}</span>
        </div>
        <p className="warn">
          <Icon name="alert" size={14} />
          <span>Nothing is saved or sent from this page. Never share PINs, PUK or eSIM QR codes, or passwords. <a href="#when-to-stop">When to stop</a></span>
        </p>
      </>
    );
  }

  return (
    <section className="alt" id="troubleshooter">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>02</em>Troubleshooter</i>
          <h2>Let’s fix it, <span className="grad">step by step</span></h2>
          <p>Five short steps. Nothing is saved or sent — you choose what to share at the end.</p>
        </div>

        <div className="tsb">
          <nav className="prog" aria-label="Troubleshooter progress">
            <small>Your progress</small>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s} className={i === step ? "cur" : i < step ? "past" : undefined} aria-current={i === step ? "step" : undefined}>
                  {i < step ? (
                    <button type="button" onClick={() => go(i)} aria-label={`Back to step ${i + 1}: ${s}`}>
                      <i><Icon name="check" size={11} /></i>{s}
                    </button>
                  ) : (
                    <span><i>{i + 1}</i>{s}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <form className="panel" onSubmit={(e) => { e.preventDefault(); if (canNext && step < 4) go(step + 1); }}>
            <fieldset>
              <legend className="sr">Step {step + 1} of 5: {title}</legend>
              <small className="stn" aria-hidden="true">Step {step + 1} of 5</small>
              <h3 ref={headingRef} tabIndex={-1}>{title}</h3>
              <p className="hint">{hint}</p>
              {body}
            </fieldset>
            <div className="pnav">
              {step > 0 && <button type="button" className="btn lt" onClick={() => go(step - 1)}>Back</button>}
              {step < 4 ? (
                <button type="submit" className="btn gr" disabled={!canNext}>Next</button>
              ) : (
                <button type="button" className="btn gr" onClick={restart}>Start over</button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
