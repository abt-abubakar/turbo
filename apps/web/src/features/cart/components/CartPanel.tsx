"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { useCart } from "@/features/cart/providers/CartContext";

export default function CartPanel() {
  const {
    items,
    cartCount,
    subtotal,
    removeFromCart,
    updateQuantity,
    loading,
    error,
  } = useCart();

  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={`Open shopping cart, ${cartCount} items`}
        className="relative flex items-center justify-center text-white transition-opacity hover:opacity-60"
      >
        <ShoppingCart size={19} />

        {cartCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-medium text-black">
            {cartCount}
          </span>
        )}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px]" />

        <Dialog.Popup className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-[#080808] p-6 text-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <Dialog.Title className="text-lg font-medium">
                Your Cart ({cartCount})
              </Dialog.Title>

              <Dialog.Description className="mt-1 text-xs text-white/40">
                Your selected items.
              </Dialog.Description>
            </div>

            <Dialog.Close
              aria-label="Close cart"
              className="rounded-full p-2 transition-colors hover:bg-white/10"
            >
              <X size={19} />
            </Dialog.Close>
          </div>

          {/* Cart items */}
          <div className="flex-1 overflow-y-auto py-5">
            {error && (
              <p role="alert" className="mb-4 text-sm text-red-400">
                {error}
              </p>
            )}

            {loading ? (
              <p className="text-sm text-white/50">Loading your cart...</p>
            ) : items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <ShoppingCart
                  size={35}
                  className="text-white/30"
                />

                <p className="text-sm text-white/50">
                  Your cart is empty.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4"
                  >
                    {/* Image */}
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-[#171717] p-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    {/* Product info */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <h3 className="line-clamp-2 text-sm">
                          {item.title}
                        </h3>

                        <p className="shrink-0 text-sm">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <p className="mt-1 text-xs text-white/40">
                        ${item.price.toFixed(2)} each
                      </p>

                      <div className="mt-auto flex items-center justify-between">
                        {/* Quantity controls */}
                        <div className="flex items-center gap-3">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity - 1
                              )
                            }
                            className="text-white/60 hover:text-white"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="text-xs">
                            {item.quantity}
                          </span>

                          <button
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity + 1
                              )
                            }
                            className="text-white/60 hover:text-white"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          aria-label={`Remove ${item.title}`}
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/40 transition-colors hover:text-red-400"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 pt-5">
            <div className="flex justify-between text-sm">
              <span className="text-white/60">Subtotal</span>

              <span>${subtotal.toFixed(2)}</span>
            </div>

            <p className="mt-2 text-xs text-white/40">
              Shipping and taxes calculated at checkout.
            </p>

            <button
              disabled={items.length === 0}
              className="mt-5 w-full bg-white py-4 text-xs font-semibold tracking-wider text-black transition-colors hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-30"
            >
              CHECKOUT
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
