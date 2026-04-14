<template>
    <div>
        <button :class="['rounded-full px-3 py-0.5 text-[0.9rem]', variants[variant] ?? variants.default]" @click="$emit('bt-click')"> <!--will show default variant as variant prop has default value as 'default' on a button, unless some value given to prop variant belonging to variants object when using RoundedButton , if prop value provided doesn't exist in varaints object safety net is added as ?? to show default variant-->
            <slot></slot>
        </button>
    </div>
</template>

<script setup>

    const variants= {
        default: 'border border-neutral-300 hover:bg-gray-100',
        success: 'bg-white border border-neutral-300 hover:bg-green-700 hover:text-white',
        danger: 'bg-red-200 text-red-900 border border-neutral-300 hover:bg-red-100'
    }
    defineProps({
        variant: {
            type:String,
            default: 'default',
        },
    })
    defineEmits(['bt-click'])
</script>