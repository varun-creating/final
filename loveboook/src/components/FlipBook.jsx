import React from "react";

export default function FlipBook({ page, total, onPrev, onNext, children }) {
  return (
    <div className="w-[740px] max-w-[92vw] mx-auto">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-xl md:text-2xl text-rose-700 select-none">
          My Love Book
        </h1>
        <div className="text-sm text-rose-600/70 font-body select-none">
          Page {page + 1} / {total}
        </div>
      </div>

      <div className="relative bg-page-bg border-2 border-page-border rounded-2xl shadow-page p-8 lined-paper page flip-enter"
           style={{ minHeight: 580 }}>
        {children}
      </div>

      <div className="mt-5 flex justify-between">
        <button
          onClick={onPrev}
          disabled={page === 0}
          className="px-4 py-2 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          ◀ Prev
        </button>
        <button
          onClick={onNext}
          disabled={page + 1 >= total}
          className="px-4 py-2 rounded-full bg-rose-500 text-white hover:bg-rose-600 disabled:opacity-40 disabled:cursor-not-allowed transition shadow"
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}
