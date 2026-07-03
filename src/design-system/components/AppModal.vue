<script setup lang="ts">
/**
 * AppModal — accessible dialog.
 *
 * - role="dialog" + aria-modal and a labelled title.
 * - Escape closes; clicking the backdrop closes.
 * - Focus is moved into the dialog on open and a basic focus trap keeps Tab
 *   within it. This is enough for a demo; a production app might use the
 *   native <dialog> element or a focus-trap library.
 */
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useFieldId } from '@/shared/composables/useFieldId';

const props = defineProps<{ open: boolean; title: string }>();
const emit = defineEmits<{ (e: 'close'): void }>();
const { t } = useI18n();

const { id: titleId } = useFieldId('modal-title');
const dialogRef = ref<HTMLElement | null>(null);
let lastFocused: HTMLElement | null = null;

function close() {
  emit('close');
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    close();
    return;
  }
  if (event.key === 'Tab' && dialogRef.value) {
    const focusable = dialogRef.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      lastFocused = document.activeElement as HTMLElement;
      document.addEventListener('keydown', onKeydown);
      await nextTick();
      dialogRef.value?.focus();
    } else {
      document.removeEventListener('keydown', onKeydown);
      lastFocused?.focus();
    }
  },
);

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="app-modal__backdrop" @click.self="close">
      <div
        ref="dialogRef"
        class="app-modal"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
      >
        <header class="app-modal__header">
          <h2 :id="titleId" class="app-modal__title">{{ title }}</h2>
          <button type="button" class="app-modal__close" :aria-label="t('a11y.close')" @click="close">
            ×
          </button>
        </header>
        <div class="app-modal__body"><slot /></div>
        <footer v-if="$slots.footer" class="app-modal__footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.app-modal__backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  z-index: 100;
}
.app-modal {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  width: min(32rem, 100%);
  max-height: 90vh;
  overflow: auto;
}
.app-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-5) var(--space-5) 0;
}
.app-modal__title {
  margin: 0;
  font-size: var(--font-size-xl);
}
.app-modal__close {
  border: none;
  background: none;
  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
  color: var(--color-text-muted);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
}
.app-modal__body {
  padding: var(--space-4) var(--space-5);
}
.app-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  padding: 0 var(--space-5) var(--space-5);
}
</style>
