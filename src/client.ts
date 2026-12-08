import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Accountpermissions } from "./resources/accountpermissions.js";
import { AssessmentRunApi } from "./resources/assessment-run-api.js";
import { AssessmentTargetApi } from "./resources/assessment-target-api.js";
import { AssessmentTemplateApi } from "./resources/assessment-template-api.js";
import { Cis } from "./resources/cis.js";
import { Cissession } from "./resources/cissession.js";
import { Codesecurity } from "./resources/codesecurity.js";
import { Codesnippet } from "./resources/codesnippet.js";
import { Configuration } from "./resources/configuration.js";
import { ConnectorApi } from "./resources/connector-api.js";
import { Coverage } from "./resources/coverage.js";
import { Delegatedadminaccounts } from "./resources/delegatedadminaccounts.js";
import { Disable } from "./resources/disable.js";
import { Ec2Deepinspectionconfiguration } from "./resources/ec2-deepinspectionconfiguration.js";
import { Ec2Deepinspectionstatus } from "./resources/ec2-deepinspectionstatus.js";
import { Enable } from "./resources/enable.js";
import { Encryptionkey } from "./resources/encryptionkey.js";
import { Filters } from "./resources/filters.js";
import { Findings } from "./resources/findings.js";
import { FreetrialinfoApi } from "./resources/freetrialinfo-api.js";
import { Members } from "./resources/members.js";
import { Ondemand } from "./resources/ondemand.js";
import { Operations } from "./resources/operations.js";
import { OrganizationConfiguration } from "./resources/organization-configuration.js";
import { Reporting } from "./resources/reporting.js";
import { Sbomexport } from "./resources/sbomexport.js";
import { Scanning } from "./resources/scanning.js";
import { StatusApi } from "./resources/status-api.js";
import { Tags } from "./resources/tags.js";
import { UsageApi } from "./resources/usage-api.js";
import { Vulnerabilities } from "./resources/vulnerabilities.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Inspector2. 1 operation(s).
 */
export class AmazonInspectorClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accountpermissions?: Accountpermissions;
  #assessmentRunApi?: AssessmentRunApi;
  #assessmentTargetApi?: AssessmentTargetApi;
  #assessmentTemplateApi?: AssessmentTemplateApi;
  #cis?: Cis;
  #cissession?: Cissession;
  #codesecurity?: Codesecurity;
  #codesnippet?: Codesnippet;
  #configuration?: Configuration;
  #connectorApi?: ConnectorApi;
  #coverage?: Coverage;
  #delegatedadminaccounts?: Delegatedadminaccounts;
  #disable?: Disable;
  #ec2Deepinspectionconfiguration?: Ec2Deepinspectionconfiguration;
  #ec2Deepinspectionstatus?: Ec2Deepinspectionstatus;
  #enable?: Enable;
  #encryptionkey?: Encryptionkey;
  #filters?: Filters;
  #findings?: Findings;
  #freetrialinfoApi?: FreetrialinfoApi;
  #members?: Members;
  #ondemand?: Ondemand;
  #operations?: Operations;
  #organizationConfiguration?: OrganizationConfiguration;
  #reporting?: Reporting;
  #sbomexport?: Sbomexport;
  #scanning?: Scanning;
  #statusApi?: StatusApi;
  #tags?: Tags;
  #usageApi?: UsageApi;
  #vulnerabilities?: Vulnerabilities;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_INSPECTOR_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonInspectorClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accountpermissions(): Accountpermissions {
    return (this.#accountpermissions ??= new Accountpermissions(this.#rawClient, this.#servers, this.#auth));
  }

  get assessmentRunApi(): AssessmentRunApi {
    return (this.#assessmentRunApi ??= new AssessmentRunApi(this.#rawClient, this.#servers, this.#auth));
  }

  get assessmentTargetApi(): AssessmentTargetApi {
    return (this.#assessmentTargetApi ??= new AssessmentTargetApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get assessmentTemplateApi(): AssessmentTemplateApi {
    return (this.#assessmentTemplateApi ??= new AssessmentTemplateApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get cis(): Cis {
    return (this.#cis ??= new Cis(this.#rawClient, this.#servers, this.#auth));
  }

  get cissession(): Cissession {
    return (this.#cissession ??= new Cissession(this.#rawClient, this.#servers, this.#auth));
  }

  get codesecurity(): Codesecurity {
    return (this.#codesecurity ??= new Codesecurity(this.#rawClient, this.#servers, this.#auth));
  }

  get codesnippet(): Codesnippet {
    return (this.#codesnippet ??= new Codesnippet(this.#rawClient, this.#servers, this.#auth));
  }

  get configuration(): Configuration {
    return (this.#configuration ??= new Configuration(this.#rawClient, this.#servers, this.#auth));
  }

  get connectorApi(): ConnectorApi {
    return (this.#connectorApi ??= new ConnectorApi(this.#rawClient, this.#servers, this.#auth));
  }

  get coverage(): Coverage {
    return (this.#coverage ??= new Coverage(this.#rawClient, this.#servers, this.#auth));
  }

  get delegatedadminaccounts(): Delegatedadminaccounts {
    return (this.#delegatedadminaccounts ??= new Delegatedadminaccounts(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get disable(): Disable {
    return (this.#disable ??= new Disable(this.#rawClient, this.#servers, this.#auth));
  }

  get ec2Deepinspectionconfiguration(): Ec2Deepinspectionconfiguration {
    return (this.#ec2Deepinspectionconfiguration ??= new Ec2Deepinspectionconfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get ec2Deepinspectionstatus(): Ec2Deepinspectionstatus {
    return (this.#ec2Deepinspectionstatus ??= new Ec2Deepinspectionstatus(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get enable(): Enable {
    return (this.#enable ??= new Enable(this.#rawClient, this.#servers, this.#auth));
  }

  get encryptionkey(): Encryptionkey {
    return (this.#encryptionkey ??= new Encryptionkey(this.#rawClient, this.#servers, this.#auth));
  }

  get filters(): Filters {
    return (this.#filters ??= new Filters(this.#rawClient, this.#servers, this.#auth));
  }

  get findings(): Findings {
    return (this.#findings ??= new Findings(this.#rawClient, this.#servers, this.#auth));
  }

  get freetrialinfoApi(): FreetrialinfoApi {
    return (this.#freetrialinfoApi ??= new FreetrialinfoApi(this.#rawClient, this.#servers, this.#auth));
  }

  get members(): Members {
    return (this.#members ??= new Members(this.#rawClient, this.#servers, this.#auth));
  }

  get ondemand(): Ondemand {
    return (this.#ondemand ??= new Ondemand(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get organizationConfiguration(): OrganizationConfiguration {
    return (this.#organizationConfiguration ??= new OrganizationConfiguration(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get reporting(): Reporting {
    return (this.#reporting ??= new Reporting(this.#rawClient, this.#servers, this.#auth));
  }

  get sbomexport(): Sbomexport {
    return (this.#sbomexport ??= new Sbomexport(this.#rawClient, this.#servers, this.#auth));
  }

  get scanning(): Scanning {
    return (this.#scanning ??= new Scanning(this.#rawClient, this.#servers, this.#auth));
  }

  get statusApi(): StatusApi {
    return (this.#statusApi ??= new StatusApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get usageApi(): UsageApi {
    return (this.#usageApi ??= new UsageApi(this.#rawClient, this.#servers, this.#auth));
  }

  get vulnerabilities(): Vulnerabilities {
    return (this.#vulnerabilities ??= new Vulnerabilities(this.#rawClient, this.#servers, this.#auth));
  }
}
