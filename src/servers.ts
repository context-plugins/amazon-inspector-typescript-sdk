import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultInspector2AssessmentRunApi: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://inspector2.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultInspector2AssessmentRunApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://inspector.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://inspector-scan.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultInspector2AssessmentRunApi: resolveBaseUrl(defaultInspector2AssessmentRunApiServer(options)),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultInspector2AssessmentRunApi: (subPath) => ({
      baseUrl: base.defaultInspector2AssessmentRunApi,
      subPath,
    }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultInspector2AssessmentRunApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultInspector2AssessmentRunApi.baseUrl.decode(
      options.serverOptions?.defaultInspector2AssessmentRunApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultInspector2AssessmentRunApi.region.decode(
        options.serverOptions?.defaultInspector2AssessmentRunApi?.region,
      ),
    },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}
