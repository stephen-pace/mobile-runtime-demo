import { useEffect, useMemo, useState } from 'react';

import { RuntimeAction, RuntimeDemoApp, RuntimePrimitive, RuntimeValueMap } from './types';

function normalizeActions(action?: RuntimeAction | RuntimeAction[]) {
  if (!action) {
    return [];
  }

  return Array.isArray(action) ? action : [action];
}

export function useRuntimeApp(app: RuntimeDemoApp) {
  const [screenStack, setScreenStack] = useState<string[]>([app.initialScreen]);
  const [values, setValues] = useState<RuntimeValueMap>(app.initialValues ?? {});
  const [activeModal, setActiveModal] = useState<string | null>(null);

  useEffect(() => {
    setScreenStack([app.initialScreen]);
    setValues(app.initialValues ?? {});
    setActiveModal(null);
  }, [app]);

  const currentScreenId = screenStack[screenStack.length - 1];
  const currentScreen = useMemo(
    () => app.screens[currentScreenId] ?? app.screens[app.initialScreen],
    [app, currentScreenId],
  );

  function setField(field: string, value: RuntimePrimitive) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
  }

  function dispatch(action?: RuntimeAction | RuntimeAction[]) {
    for (const nextAction of normalizeActions(action)) {
      switch (nextAction.type) {
        case 'navigate':
          if (app.screens[nextAction.screen]) {
            setScreenStack((currentStack) => [...currentStack, nextAction.screen]);
            setActiveModal(null);
          }
          break;
        case 'back':
          setScreenStack((currentStack) =>
            currentStack.length > 1 ? currentStack.slice(0, -1) : currentStack,
          );
          setActiveModal(null);
          break;
        case 'setField':
          setField(nextAction.field, nextAction.value);
          break;
        case 'toggleField':
          setValues((currentValues) => ({
            ...currentValues,
            [nextAction.field]: !Boolean(currentValues[nextAction.field]),
          }));
          break;
        case 'openModal':
          setActiveModal(nextAction.modalId);
          break;
        case 'closeModal':
          setActiveModal(null);
          break;
        case 'resetApp':
          setScreenStack([app.initialScreen]);
          setValues(app.initialValues ?? {});
          setActiveModal(null);
          break;
      }
    }
  }

  return {
    activeModal,
    canGoBack: screenStack.length > 1,
    currentScreen,
    dispatch,
    setField,
    values,
  };
}
