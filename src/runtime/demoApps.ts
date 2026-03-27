import { financeDemo } from './demos/financeDemo';
import { onboardingDemo } from './demos/onboardingDemo';
import { restaurantDemo } from './demos/restaurantDemo';
import { RuntimeDemoApp } from './types';

export const demoApps: RuntimeDemoApp[] = [onboardingDemo, restaurantDemo, financeDemo];

export const demoAppMap = Object.fromEntries(demoApps.map((app) => [app.id, app])) as Record<
  string,
  RuntimeDemoApp
>;
