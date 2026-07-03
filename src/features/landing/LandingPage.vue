<script setup lang="ts">
/**
 * LandingPage — marketing entry point.
 *
 * Composed of small presentational sections plus the reusable LoanCalculator
 * feature widget. No business logic here beyond navigation.
 */
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { AppButton, AppCard } from '@/design-system/components';
import LoanCalculator from '@/features/loan-calculator/components/LoanCalculator.vue';

const { t } = useI18n();

const steps = computed(() => [
  { title: t('landing.how.steps.apply.title'), text: t('landing.how.steps.apply.text') },
  { title: t('landing.how.steps.compare.title'), text: t('landing.how.steps.compare.text') },
  { title: t('landing.how.steps.sign.title'), text: t('landing.how.steps.sign.text') },
]);

const benefits = computed(() => [
  { title: t('landing.benefits.oneApplication.title'), text: t('landing.benefits.oneApplication.text') },
  { title: t('landing.benefits.clearRate.title'), text: t('landing.benefits.clearRate.text') },
  { title: t('landing.benefits.noHiddenFees.title'), text: t('landing.benefits.noHiddenFees.text') },
  { title: t('landing.benefits.youDecide.title'), text: t('landing.benefits.youDecide.text') },
]);
</script>

<template>
  <div class="landing">
    <!-- Hero -->
    <section class="landing__hero">
      <div class="landing__hero-copy">
        <h1 class="landing__title">{{ t('landing.hero.title') }}</h1>
        <p class="landing__lead">
          {{ t('landing.hero.lead') }}
        </p>
        <div class="landing__cta">
          <RouterLink to="/apply">
            <AppButton>{{ t('landing.hero.startApplication') }}</AppButton>
          </RouterLink>
          <RouterLink to="/dashboard">
            <AppButton variant="secondary">{{ t('common.toMyPages') }}</AppButton>
          </RouterLink>
        </div>
      </div>
      <LoanCalculator class="landing__calculator" />
    </section>

    <!-- Process -->
    <section class="landing__section" aria-labelledby="how-heading">
      <h2 id="how-heading">{{ t('landing.how.title') }}</h2>
      <ol class="landing__steps">
        <li v-for="(step, index) in steps" :key="step.title">
          <AppCard>
            <span class="landing__step-number" aria-hidden="true">{{ index + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </AppCard>
        </li>
      </ol>
    </section>

    <!-- Benefits -->
    <section class="landing__section" aria-labelledby="benefits-heading">
      <h2 id="benefits-heading">{{ t('landing.benefits.title') }}</h2>
      <div class="landing__benefits">
        <AppCard v-for="benefit in benefits" :key="benefit.title">
          <h3>{{ benefit.title }}</h3>
          <p>{{ benefit.text }}</p>
        </AppCard>
      </div>
    </section>

    <!-- Trust / compliance -->
    <section class="landing__section landing__trust" aria-labelledby="trust-heading">
      <h2 id="trust-heading">{{ t('landing.trust.title') }}</h2>
      <p>
        {{ t('landing.trust.body') }}
      </p>
      <p class="landing__trust-note">
        {{ t('landing.trust.note') }}
      </p>
      <RouterLink to="/apply">
        <AppButton>{{ t('common.getStarted') }}</AppButton>
      </RouterLink>
    </section>
  </div>
</template>

<style scoped>
.landing__hero {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: var(--space-7);
  align-items: center;
  padding: var(--space-6) 0 var(--space-8);
}
.landing__title {
  font-size: var(--font-size-3xl);
}
.landing__lead {
  font-size: var(--font-size-lg);
  color: var(--color-text-muted);
  max-width: 48ch;
}
.landing__cta {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
  margin-top: var(--space-5);
}
.landing__section {
  padding: var(--space-7) 0;
  border-top: 1px solid var(--color-border);
}
.landing__steps,
.landing__benefits {
  list-style: none;
  margin: var(--space-5) 0 0;
  padding: 0;
  display: grid;
  gap: var(--space-4);
}
.landing__steps {
  grid-template-columns: repeat(3, 1fr);
}
.landing__benefits {
  grid-template-columns: repeat(2, 1fr);
}
.landing__steps h3,
.landing__benefits h3 {
  margin-bottom: var(--space-2);
  font-size: var(--font-size-lg);
}
.landing__steps p,
.landing__benefits p {
  margin: 0;
  color: var(--color-text-muted);
}
.landing__step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--color-brand-600);
  color: var(--color-text-inverse);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-3);
}
.landing__trust {
  max-width: 70ch;
}
.landing__trust p {
  color: var(--color-text-muted);
}
.landing__trust-note {
  font-size: var(--font-size-sm);
}
@media (max-width: 860px) {
  .landing__hero {
    grid-template-columns: 1fr;
  }
  .landing__steps {
    grid-template-columns: 1fr;
  }
  .landing__benefits {
    grid-template-columns: 1fr;
  }
}
</style>
