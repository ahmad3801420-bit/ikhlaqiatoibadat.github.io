import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}

export function PWAInstallButton({ lang }: { lang: "en" | "ur" }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const en = lang === "en";

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <Button variant="outline" onClick={install}>
        <Download />
        {en ? "Install app" : "ایپ انسٹال کریں"}
      </Button>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button variant="outline" onClick={() => setShowIOSGuide(true)}>
          <Download />
          {en ? "Install app" : "ایپ انسٹال کریں"}
        </Button>
        {showIOSGuide ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-sm rounded-lg border bg-paper p-5 shadow-xl">
              <div className="mb-3 flex items-center gap-3">
                <img
                  src="/app-icon.png"
                  alt="Ikhlaqiat-o-Ibadat logo"
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <h3 className="text-base font-bold">
                  {en ? "Install as shortcut" : "شارٹ کٹ انسٹال کریں"}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-soft">
                {en
                  ? "Tap the Share button in Safari, then choose “Add to Home Screen” to install this book with its logo."
                  : "سفاری میں Share بٹن دبائیں اور پھر “Add to Home Screen” منتخب کریں تاکہ یہ کتاب اپنے لوگو کے ساتھ انسٹال ہو جائے۔"}
              </p>
              <Button
                className="mt-4 w-full"
                onClick={() => setShowIOSGuide(false)}
              >
                {en ? "Close" : "بند کریں"}
              </Button>
            </div>
          </div>
        ) : null}
      </>
    );
  }

  return null;
}
