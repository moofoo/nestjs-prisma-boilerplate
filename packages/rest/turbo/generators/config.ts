import { PlopTypes } from "@turbo/gen";

import pluralize from "pluralize";

import { Prisma } from "database";

const modelNames = Object.values(Prisma.ModelName);

export default function generator(plop: PlopTypes.NodePlopAPI) {
  plop.setHelper("pluralize", (txt: string) => pluralize(txt, 2));

  plop.setHelper("singularize", (txt: string) => pluralize(txt, 1));

  plop.setGenerator("prisma-model-crud", {
    description:
      "Generates fetch functions and Tanstack Query hooks for prisma models",
    prompts: [
      {
        type: "list",
        name: "model",
        message: "Generate code for which Prisma model?",
        choices: modelNames,
      },
    ],

    actions: function () {
      return [
        {
          type: "add",
          path: "{{ turbo.paths.workspace }}/src/api/{{ lowerCase (pluralize model) }}/requests.ts",
          templateFile: "templates/prisma-model-fetch-template.hbs",
          force: true,
        },
        {
          type: "add",
          path: "{{ turbo.paths.workspace }}/src/api/{{ lowerCase (pluralize model) }}/index.ts",
          templateFile: "templates/prisma-model-query-template.hbs",
          force: true,
        },
      ];
    },
  });
}
