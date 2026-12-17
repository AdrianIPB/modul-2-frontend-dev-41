import React from "react";

export default function GridPage() {
  return (
    <>
      {/* Grid */}
      <h1 className="">This is a grid</h1>
      <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-5">
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
        <div className="bg-amber-600">1</div>
      </div>
      {/* flexbox */}
      <section className="flex justify-center mt-10">
        <h1 className="text-[10px] bg-[#5b5b5b] ">This is grid</h1>
      </section>
    </>
  );
}
