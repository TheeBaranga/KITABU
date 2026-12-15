const modules = [
  'rendering',
  'page-turning',
  'writing',
  'camera',
  'persistence',
];

module.exports = {
  forbidden: [
    {
      name: 'no-circular-dependencies',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'core-must-be-independent',
      severity: 'error',
      from: { path: '^src/core/' },
      to: {
        path: '^src/',
        pathNot: '^src/core/',
      },
    },
    {
      name: 'shared-must-be-independent',
      severity: 'error',
      from: { path: '^src/shared/' },
      to: {
        path: '^src/(app|modules|infrastructure|prototypes)/',
      },
    },
    {
      name: 'modules-must-not-depend-on-application',
      severity: 'error',
      from: { path: '^src/modules/' },
      to: {
        path: '^src/(app|infrastructure|prototypes)/',
      },
    },
    {
      name: 'production-must-not-import-prototypes',
      severity: 'error',
      from: { path: '^src/(?!prototypes/)' },
      to: { path: '^src/prototypes/' },
    },
    ...modules.map((name) => ({
      name: `isolate-${name}`,
      severity: 'error',
      from: { path: `^src/modules/${name}/` },
      to: {
        path: '^src/modules/',
        pathNot: `^src/modules/${name}/`,
      },
    })),
  ],
  options: {
    doNotFollow: {
      path: 'node_modules',
    },
    tsPreCompilationDeps: true,
    tsConfig: {
      fileName: 'tsconfig.app.json',
    },
  },
};