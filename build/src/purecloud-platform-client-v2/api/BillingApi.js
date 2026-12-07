import ApiClient from '../ApiClient.js';


class BillingApi {
	/**
	 * Billing service.
	 * @module purecloud-platform-client-v2/api/BillingApi
	 * @version 268.0.0
	 */

	/**
	 * Constructs a new BillingApi. 
	 * @alias module:purecloud-platform-client-v2/api/BillingApi
	 * @class
	 * @param {module:purecloud-platform-client-v2/ApiClient} apiClient Optional API client implementation to use,
	 * default to {@link module:purecloud-platform-client-v2/ApiClient#instance} if unspecified.
	 */
	constructor(apiClient) {
		this.apiClient = apiClient || ApiClient.instance;
	}


	/**
	 * Get billing contract
	 * Retrieve a single contract from the system.
	 * @param {String} contractId The contract number.
	 * @param {Object} opts Optional parameters
	 * @param {Boolean} opts.includeAiSubItemCharges Whether to include contract plans representing AI sub-item charges. When false, excludes plans for AI token bundle SKUs whose product.unitOfMeasure is not Token. When true or omitted, returns all contract plans. (default to true)
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 * getBillingContract is a preview method and is subject to both breaking and non-breaking changes at any time without notice
	 */
	getBillingContract(contractId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'contractId' is set
		if (contractId === undefined || contractId === null || contractId === '') {
			throw 'Missing the required parameter "contractId" when calling getBillingContract';
		}

		return this.apiClient.callApi(
			'/api/v2/billing/contracts/{contractId}', 
			'GET', 
			{ 'contractId': contractId },
			{ 'includeAiSubItemCharges': opts['includeAiSubItemCharges'] },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Get contract billing period
	 * Fetch the billing information for a given Organization by billing period.
	 * @param {String} contractId The contract number.
	 * @param {String} billingPeriodId The Billing Period Id for the Org.
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 * getBillingContractBillingperiod is a preview method and is subject to both breaking and non-breaking changes at any time without notice
	 */
	getBillingContractBillingperiod(contractId, billingPeriodId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'contractId' is set
		if (contractId === undefined || contractId === null || contractId === '') {
			throw 'Missing the required parameter "contractId" when calling getBillingContractBillingperiod';
		}
		// verify the required parameter 'billingPeriodId' is set
		if (billingPeriodId === undefined || billingPeriodId === null || billingPeriodId === '') {
			throw 'Missing the required parameter "billingPeriodId" when calling getBillingContractBillingperiod';
		}

		return this.apiClient.callApi(
			'/api/v2/billing/contracts/{contractId}/billingperiods/{billingPeriodId}', 
			'GET', 
			{ 'contractId': contractId,'billingPeriodId': billingPeriodId },
			{  },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Get billing contracts
	 * Retrieve a list of contracts stored in the system.
	 * @param {Object} opts Optional parameters
	 * @param {String} opts.before The cursor that points to the start of the set of entities that has been returned.
	 * @param {String} opts.after The cursor that points to the end of the set of entities that has been returned.
	 * @param {String} opts.pageSize Number of entities to return. Maximum of 10.
	 * @param {String} opts.dateStart Start date for the query. When dateEnd is also supplied, dateStart must be on or before dateEnd. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
	 * @param {String} opts.dateEnd End date for the query. When dateStart is also supplied, dateEnd must be on or after dateStart. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
	 * @param {Object} opts.status Filter by the status of contracts
	 * @param {String} opts.externalNumber Filter by the unique external number.
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 * getBillingContracts is a preview method and is subject to both breaking and non-breaking changes at any time without notice
	 */
	getBillingContracts(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/billing/contracts', 
			'GET', 
			{  },
			{ 'before': opts['before'],'after': opts['after'],'pageSize': opts['pageSize'],'dateStart': opts['dateStart'],'dateEnd': opts['dateEnd'],'status': opts['status'],'externalNumber': opts['externalNumber'] },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Get invoice document
	 * Fetch the document for a specific invoice.
	 * @param {String} invoiceId invoiceId
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 * getBillingContractsInvoiceDocument is a preview method and is subject to both breaking and non-breaking changes at any time without notice
	 */
	getBillingContractsInvoiceDocument(invoiceId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'invoiceId' is set
		if (invoiceId === undefined || invoiceId === null || invoiceId === '') {
			throw 'Missing the required parameter "invoiceId" when calling getBillingContractsInvoiceDocument';
		}

		return this.apiClient.callApi(
			'/api/v2/billing/contracts/invoices/{invoiceId}/document', 
			'GET', 
			{ 'invoiceId': invoiceId },
			{  },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Get invoice lines
	 * Fetch a list of all bills for the specified account.
	 * @param {String} invoiceId invoiceId
	 * @param {Object} opts Optional parameters
	 * @param {String} opts.before The cursor that points to the start of the set of entities that has been returned.
	 * @param {String} opts.after The cursor that points to the end of the set of entities that has been returned.
	 * @param {String} opts.pageSize Number of entities to return. Maximum of 200.
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 * getBillingContractsInvoiceLines is a preview method and is subject to both breaking and non-breaking changes at any time without notice
	 */
	getBillingContractsInvoiceLines(invoiceId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'invoiceId' is set
		if (invoiceId === undefined || invoiceId === null || invoiceId === '') {
			throw 'Missing the required parameter "invoiceId" when calling getBillingContractsInvoiceLines';
		}

		return this.apiClient.callApi(
			'/api/v2/billing/contracts/invoices/{invoiceId}/lines', 
			'GET', 
			{ 'invoiceId': invoiceId },
			{ 'before': opts['before'],'after': opts['after'],'pageSize': opts['pageSize'] },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Get invoices
	 * Retrieve a list of invoices stored in the system.
	 * @param {Object} opts Optional parameters
	 * @param {String} opts.before The cursor that points to the start of the set of entities that has been returned.
	 * @param {String} opts.after The cursor that points to the end of the set of entities that has been returned.
	 * @param {String} opts.pageSize Number of entities to return. Maximum of 200.
	 * @param {String} opts.dateStart Start date for the query. When dateEnd is also supplied, dateStart must be on or before dateEnd. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
	 * @param {String} opts.dateEnd End date for the query. When dateStart is also supplied, dateEnd must be on or after dateStart. Dates are represented as an ISO-8601 string. For example: yyyy-MM-dd
	 * @param {Object} opts.paymentStatus Payment Status
	 * @param {String} opts.agreementId Filter invoices by agreement ID.
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 * getBillingContractsInvoices is a preview method and is subject to both breaking and non-breaking changes at any time without notice
	 */
	getBillingContractsInvoices(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/billing/contracts/invoices', 
			'GET', 
			{  },
			{ 'before': opts['before'],'after': opts['after'],'pageSize': opts['pageSize'],'dateStart': opts['dateStart'],'dateEnd': opts['dateEnd'],'paymentStatus': opts['paymentStatus'],'agreementId': opts['agreementId'] },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Get a report of the billable license usages
	 * Report is of the billable usages (e.g. licenses and devices utilized) for a given period. If responses status is InProgress, wait a few seconds, then try the same request again.
	 * @param {Date} startDate The period start date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
	 * @param {Date} endDate The period end date. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getBillingReportsBillableusage(startDate, endDate, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'startDate' is set
		if (startDate === undefined || startDate === null) {
			throw 'Missing the required parameter "startDate" when calling getBillingReportsBillableusage';
		}
		// verify the required parameter 'endDate' is set
		if (endDate === undefined || endDate === null) {
			throw 'Missing the required parameter "endDate" when calling getBillingReportsBillableusage';
		}

		return this.apiClient.callApi(
			'/api/v2/billing/reports/billableusage', 
			'GET', 
			{  },
			{ 'startDate': startDate,'endDate': endDate },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Get the billing overview for an organization that is managed by a partner.
	 * Tax Disclaimer: Prices returned by this API do not include applicable taxes. It is the responsibility of the customer to pay all taxes that are appropriate in their jurisdiction. See the PureCloud API Documentation in the Developer Center for more information about this API: https://developer.mypurecloud.com/api/rest/v2/
	 * @param {String} trustorOrgId The organization ID of the trustor (customer) organization.
	 * @param {Object} opts Optional parameters
	 * @param {Number} opts.billingPeriodIndex 0 for active period (overview data may change until period closes). 1 for prior completed billing period. 2 for two billing cycles prior, and so on. (default to 0)
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getBillingTrusteebillingoverviewTrustorOrgId(trustorOrgId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'trustorOrgId' is set
		if (trustorOrgId === undefined || trustorOrgId === null || trustorOrgId === '') {
			throw 'Missing the required parameter "trustorOrgId" when calling getBillingTrusteebillingoverviewTrustorOrgId';
		}

		return this.apiClient.callApi(
			'/api/v2/billing/trusteebillingoverview/{trustorOrgId}', 
			'GET', 
			{ 'trustorOrgId': trustorOrgId },
			{ 'billingPeriodIndex': opts['billingPeriodIndex'] },
			{  },
			{  },
			null, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Submit metered app usage data.
	 * 
	 * @param {String} organizationId The ID of the customer organization to submit usage for.
	 * @param {Object} opts Optional parameters
	 * @param {Object} opts.body App usage submission detail
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postBillingVendorusageOrganization(organizationId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'organizationId' is set
		if (organizationId === undefined || organizationId === null || organizationId === '') {
			throw 'Missing the required parameter "organizationId" when calling postBillingVendorusageOrganization';
		}

		return this.apiClient.callApi(
			'/api/v2/billing/vendorusage/organizations/{organizationId}', 
			'POST', 
			{ 'organizationId': organizationId },
			{  },
			{  },
			{  },
			opts['body'], 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

}


export default BillingApi;
