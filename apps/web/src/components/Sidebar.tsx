"use client";

import { Dialog } from "@base-ui/react/dialog";
import { PanelLeft, ChevronsLeft  } from "lucide-react";

export default function Sidebar() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="flex items-center justify-center text-white">
        <span className="sr-only">Open menu</span>
        <PanelLeft size={19}/>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] transition-opacity" />

        <Dialog.Popup className="fixed left-0 top-0 z-[70] flex h-full w-[85%] max-w-sm flex-col bg-[#111] p-8 text-white shadow-2xl transition-transform duration-300">

          <div className="flex items-center justify-between">
            <Dialog.Title className="text-xl font-medium">
              About Vercel Store
            </Dialog.Title>

            <Dialog.Close
              className="rounded-full p-2 hover:bg-white/10"
              aria-label="Close menu"
            >
              <ChevronsLeft  size={19}/>

            </Dialog.Close>
          </div>

          <Dialog.Description className="mt-8 text-sm leading-7 text-white/60">
            Vercel Store is a collection of obejcts where you can find unique creative items.
          </Dialog.Description>

          <div className="mt-10 space-y-6 text-sm">
            <a href="#" className="block hover:text-white/60">
              About us
            </a>

            <a href="#" className="block hover:text-white/60">
              Contact
            </a>

            <a href="#" className="block hover:text-white/60">
              Shipping & Returns
            </a>
          </div>

          <div className="mt-auto border-t border-white/10 pt-6 text-xs text-white/40">
            @ Vercel Store
          </div>

        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}