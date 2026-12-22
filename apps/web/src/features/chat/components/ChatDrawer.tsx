"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ChevronsRight, CornerDownLeft, MessageCircle  } from "lucide-react";

export default function ChatPanel() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="Open store assistant"
        className="relative flex items-center justify-center text-white transition-opacity hover:opacity-60"
      >
        <MessageCircle  size={19} />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px]" />

        <Dialog.Popup className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-black p-6 text-white shadow-2xl">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-mono text-xs font-medium tracking-[0.15em] text-white uppercase">
              STORE ASSISTANT
            </Dialog.Title>

            <Dialog.Description className="sr-only">
              Store assistant chat panel.
            </Dialog.Description>

            <Dialog.Close
              aria-label="Close store assistant"
              className="flex h-8 w-8 items-center justify-center bg-black text-white/80 transition-colors hover:bg-black hover:text-white"
            >
              <ChevronsRight size={15} />
            </Dialog.Close>
          </div>

          <div className="flex-1" />

          <div className="pt-2">
            <p className="mb-3.5 text-sm text-white/90">
              Hi, how can I help?
            </p>

            <div className="flex items-center justify-between border border-white/20 bg-[#0a0a0a] px-3.5 py-3 focus-within:border-white/30 shadow-sm shadow-white/50">
              <input
                type="text"
                placeholder="Ask anything..."
                className="flex-1 bg-transparent text-sm text-white placeholder-white/40 focus:outline-none "
              />
              <button
                type="button"
                aria-label="Send message"
                className="ml-2 text-white/60 transition-colors hover:text-white"
              >
                <CornerDownLeft size={15} />
              </button>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
