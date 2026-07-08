"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Camera, Search } from "lucide-react";
import { getFeatureAccess } from "@/lib/calculators/featureAccess";
import { mockSubscriptionTier } from "@/lib/mock-data";
import { BarcodeMatchResult } from "@/types";
import { CalculatorCard } from "@/components/ui/CalculatorCard";
import { UpgradeBadge } from "@/components/ui/UpgradeBadge";

export function BarcodeScannerPanel() {
  const access = getFeatureAccess(mockSubscriptionTier, "barcodeScanner");
  const scannerRef = useRef<{ clear: () => void | Promise<void> } | null>(null);
  const [barcode, setBarcode] = useState("890100000001");
  const [state, setState] = useState<{ loading: boolean; result?: BarcodeMatchResult; error?: string }>({ loading: false });
  const [cameraEnabled, setCameraEnabled] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function setupScanner() {
      if (!cameraEnabled || !access.allowed) {
        return;
      }

      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        const scanner = new Html5Qrcode("barcode-camera");
        scannerRef.current = scanner;
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 220, height: 120 } },
          async (decodedText) => {
            if (!cancelled) {
              setBarcode(decodedText);
              setCameraEnabled(false);
            }
          },
          () => undefined
        );
      } catch {
        if (!cancelled) {
          setState({ loading: false, error: "Camera access could not be started in this browser." });
        }
      }
    }

    setupScanner();

    return () => {
      cancelled = true;
      if (scannerRef.current) {
        Promise.resolve(scannerRef.current.clear()).catch(() => undefined);
        scannerRef.current = null;
      }
    };
  }, [access.allowed, cameraEnabled]);

  async function lookup() {
    setState({ loading: true });
    try {
      const response = await fetch("/api/barcode/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ barcode })
      });
      const data = await response.json();
      setState({ loading: false, result: data.result });
    } catch {
      setState({ loading: false, error: "Barcode lookup failed." });
    }
  }

  return (
    <CalculatorCard
      title="Barcode Nutrition Matching"
      description="Scan packaged foods with the browser camera or enter a barcode manually. This uses a mock provider today and is ready for a real food API later."
      badge={!access.allowed ? <UpgradeBadge label="Premium" /> : undefined}
    >
      {!access.allowed ? (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          <p>{access.reason}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold">
              <Camera className="h-4 w-4" />
              Upgrade to unlock camera scanning
            </span>
            <Link href="/dashboard/add-food" className="inline-flex items-center gap-2 rounded-full border border-amber-300 px-4 py-2 font-semibold">
              <Search className="h-4 w-4" />
              Use manual food search instead
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-3xl border border-line bg-white p-4">
            <div id="barcode-camera" className="min-h-44 rounded-2xl bg-slate-100" />
            <div className="mt-4 flex flex-wrap gap-3">
              <button className="rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white" onClick={() => setCameraEnabled(true)}>
                Start camera
              </button>
              <button className="rounded-full border border-line px-4 py-3 text-sm font-semibold" onClick={() => setCameraEnabled(false)}>
                Stop camera
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="mt-6 flex flex-col gap-3 md:flex-row">
        <input value={barcode} onChange={(event) => setBarcode(event.target.value)} className="flex-1 rounded-2xl border border-line bg-white px-4 py-3" placeholder="Enter barcode" />
        <button onClick={lookup} className="rounded-full bg-sky px-5 py-3 text-sm font-semibold text-white">
          {state.loading ? "Looking up..." : "Lookup barcode"}
        </button>
      </div>
      {state.error ? <p className="mt-4 rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{state.error}</p> : null}
      {state.result ? (
        <div className="mt-4 rounded-3xl border border-line bg-white p-5">
          {state.result.food ? (
            <div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{state.result.food.name}</h3>
                  <p className="text-sm text-slate-500">Confidence {state.result.confidence}%</p>
                </div>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{state.result.exactMatch ? "Exact match" : "Fallback match"}</span>
              </div>
              <div className="mt-4 flex gap-4 text-sm text-slate-700">
                <span>{state.result.food.calories} kcal</span>
                <span>P {state.result.food.proteinG}g</span>
                <span>C {state.result.food.carbsG}g</span>
                <span>F {state.result.food.fatG}g</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-600">No product match was found. Switch to manual food search to log the item instead.</p>
          )}
        </div>
      ) : null}
    </CalculatorCard>
  );
}
