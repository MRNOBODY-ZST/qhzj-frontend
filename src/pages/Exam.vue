<template>
    <TemplatePage>
      <div class="mt-4 -mb-3">
        <div class="not-prose relative bg-slate-50 rounded-xl overflow-hidden dark:bg-slate-800/25">
        <div
          style="background-position: 10px 10px"
          class="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"
        ></div>
        <div class="relative rounded-xl overflow-auto">
            <div class="max-w-md mx-auto bg-white shadow py-6 px-4">
              <fieldset>
                <legend class="text-base font-semibold text-slate-900 dark:text-slate-200">
                  Payment method
                </legend>
                <div class="mt-4 space-y-2">
                  <label
                    v-for="method in paymentMethods"
                    :key="method.id"
                    :for="method.id"
                    class="text-slate-700 has-[:checked]:ring-indigo-200 has-[:checked]:text-indigo-900 has-[:checked]:bg-indigo-50 grid grid-cols-[24px_1fr_auto] items-center gap-6 rounded-lg p-4 ring-1 ring-transparent hover:bg-slate-100"
                  >
                    <component :is="method.icon" />
                    {{ method.name }}
                    <input
                      :name="method.name"
                      :id="method.id"
                      :value="method.value"
                      type="radio"
                      class="box-content h-1.5 w-1.5 appearance-none rounded-full border-[5px] border-white bg-white bg-clip-padding outline-none ring-1 ring-gray-950/10 checked:border-indigo-500 checked:ring-indigo-500"
                      :checked="method.checked"
                      @click="blurOnClick"
                    />
                  </label>
                </div>
              </fieldset>
            </div>
          </div>
        <div
          class="absolute inset-0 pointer-events-none border border-black/5 rounded-xl dark:border-white/5"
        ></div>
      </div>
    </div>
  </TemplatePage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TemplatePage from '../pages/Template.vue'

const paymentMethods = ref([
  { id: 'google', name: 'Google Pay', value: 'google', icon: 'GooglePayIcon', checked: true },
  { id: 'apple', name: 'Apple Pay', value: 'apple', icon: 'ApplePayIcon', checked: false },
  { id: 'credit-card', name: 'Credit Card', value: 'credit-card', icon: 'CreditCardIcon', checked: false },
])

const blurOnClick = (event: Event) => {
  const target = event.target as HTMLElement
  target.blur()
}
</script>
