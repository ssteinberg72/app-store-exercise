import { useState } from 'react'
import './src/Footer.css'

function Iphone(props) {
  return (
      <header>
        <h1>Explore Iphone</h1>
       <div class="container mx-auto px-4 py-8">
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
    {/* <!-- Card 1: iPhone Pro --> */}
    <a href="#" class="relative flex min-h-[400px] flex-col items-start justify-end overflow-hidden rounded-2xl p-6 text-white transition-transform duration-300 ease-in-out hover:scale-[1.025]">
     {/*  <!-- Background Image --> */}
      <img
        src="https://www.apple.com/v/iphone-16/f/images/overview/contrast/iphone_16__flbknhdndb22_xlarge.jpg"
        alt="iPhone 15 Pro"
        class="absolute inset-0 h-full w-full object-cover"
      />
      {/*  <!-- Gradient Overlay --> */}
      <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent"></div>

      {/*  <!-- Content --> */}
      <div class="relative z-10 flex flex-col items-start">
        <span class="text-sm font-semibold text-gray-400">Explore</span>
        <h3 class="text-3xl font-bold">iPhone 16 Pro</h3>
        <p class="mt-2 text-sm">Our most powerful iPhones yet.</p>
        <button class="mt-4 rounded-full bg-white px-4 py-1.5 text-black text-sm font-semibold">Shop</button>
      </div>
    </a>

    {/*  <!-- Card 2: iPhone --> */}
    <a href="#" class="relative flex min-h-[400px] flex-col items-start justify-end overflow-hidden rounded-2xl p-6 text-white transition-transform duration-300 ease-in-out hover:scale-[1.025]">
    {/*   <!-- Background Image --> */}
      <img
        src="https://www.apple.com/v/iphone-16/f/images/overview/contrast/iphone_16__flbknhdndb22_xlarge.jpg"
        alt="iPhone 16 Pro"
        class="absolute inset-0 h-full w-full object-cover"
      />
    {/*   <!-- Gradient Overlay --> */}
      <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent"></div>

   {/*    <!-- Content --> */}
      <div class="relative z-10 flex flex-col items-start">
        <span class="text-sm font-semibold text-gray-400">Explore</span>
        <h3 class="text-3xl font-bold">iPhone 15</h3>
        <p class="mt-2 text-sm">A new camera, a new design.</p>
        <button class="mt-4 rounded-full bg-white px-4 py-1.5 text-black text-sm font-semibold">Shop</button>
      </div>
    </a>

   {/*  <!-- Card 3: Switch --> */}
    <a href="#" class="relative flex min-h-[400px] flex-col items-start justify-end overflow-hidden rounded-2xl p-6 text-white transition-transform duration-300 ease-in-out hover:scale-[1.025]">
   {/*    <!-- Background Image --> */}
      <img
        src="https://www.apple.com/v/iphone-16/f/images/overview/contrast/iphone_16__flbknhdndb22_xlarge.jpg"
        alt="Switch and Save"
        class="absolute inset-0 h-full w-full object-cover"
      />
   {/*    <!-- Gradient Overlay --> */}
      <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent"></div>

  {/*     <!-- Content --> */}
      <div class="relative z-10 flex flex-col items-start">
        <span class="text-sm font-semibold text-gray-400">Shop</span>
        <h3 class="text-3xl font-bold">Switch and Save</h3>
        <p class="mt-2 text-sm">Find the perfect iPhone for you.</p>
        <button class="mt-4 rounded-full bg-white px-4 py-1.5 text-black text-sm font-semibold">Trade-in</button>
      </div>
    </a>
  </div>
</div>

        </header>
  )
}

export default Iphone
