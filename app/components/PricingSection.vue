<template>
  <section class="py-20 bg-base-200">
    <div class="max-w-6xl mx-auto px-6">
      <h2 class="text-4xl font-bold text-center mb-12">Pricing</h2>

      <div class="grid md:grid-cols-3 gap-8">
        <div class="card bg-base-100 shadow">
          <div class="card-body">
            <h3 class="card-title">Free</h3>
            <p class="text-2xl font-bold">$0</p>
            <ul class="mt-4 space-y-2">
              <li>✓ Limited labs</li>
              <li>✓ Community access</li>
            </ul>
            <div class="card-actions mt-6">
              <button class="btn btn-outline w-full">Start Free</button>
            </div>
          </div>
        </div>

        <div class="card bg-primary text-primary-content shadow-xl scale-105">
          <div class="card-body">
            <h3 class="card-title">Academy</h3>
            <p class="text-2xl font-bold">$18/mo</p>
            <ul class="mt-4 space-y-2">
              <li>✓ All labs</li>
              <li>✓ Guided paths</li>
              <li>✓ Certificates</li>
            </ul>
            <div class="card-actions mt-6">
              <button class="btn btn-secondary w-full">Subscribe</button>
            </div>
          </div>
        </div>

        <div class="card bg-base-100 shadow">
          <div class="card-body">
            <h3 class="card-title">Business</h3>
            <p class="text-2xl font-bold">Custom</p>
            <ul class="mt-4 space-y-2">
              <li>✓ Teams</li>
              <li>✓ Analytics</li>
              <li>✓ SSO</li>
            </ul>
            <div class="card-actions mt-6">
              <button class="btn btn-outline w-full">Contact Sales</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
