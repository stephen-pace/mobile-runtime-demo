import Ajv from 'ajv';

const ajv = new Ajv();

const runtimeComponentSchema = {
  type: 'object',
  properties: {
    type: { type: 'string' },
    children: {
      type: 'array',
      items: { $ref: '#/$defs/component' },
    },
  },
  required: ['type'],
  additionalProperties: true,
} as const;

const runtimeDemoAppSchema = {
  $id: 'RuntimeDemoApp',
  type: 'object',
  required: ['id', 'label', 'description', 'theme', 'initialScreen', 'screens'],
  additionalProperties: false,
  properties: {
    id: { type: 'string' },
    label: { type: 'string' },
    description: { type: 'string' },
    initialScreen: { type: 'string' },
    initialValues: {
      type: 'object',
      nullable: true,
      additionalProperties: {
        anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }],
      },
    },
    theme: {
      type: 'object',
      required: [
        'background',
        'surface',
        'surfaceAlt',
        'card',
        'border',
        'text',
        'muted',
        'accent',
        'accentSoft',
        'success',
        'warning',
      ],
      additionalProperties: false,
      properties: {
        background: { type: 'string' },
        surface: { type: 'string' },
        surfaceAlt: { type: 'string' },
        card: { type: 'string' },
        border: { type: 'string' },
        text: { type: 'string' },
        muted: { type: 'string' },
        accent: { type: 'string' },
        accentSoft: { type: 'string' },
        success: { type: 'string' },
        warning: { type: 'string' },
      },
    },
    screens: {
      type: 'object',
      additionalProperties: {
        type: 'object',
        required: ['screen', 'components'],
        additionalProperties: false,
        properties: {
          screen: { type: 'string' },
          components: {
            type: 'array',
            items: { $ref: '#/$defs/component' },
          },
        },
      },
    },
  },
  $defs: {
    component: runtimeComponentSchema,
  },
} as const;

export const validateRuntimeDemoApp = ajv.compile(runtimeDemoAppSchema);
