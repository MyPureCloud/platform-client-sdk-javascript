import ApiClient from '../ApiClient.js';


class TelephonyApi {
	/**
	 * Telephony service.
	 * @module purecloud-platform-client-v2/api/TelephonyApi
	 * @version 268.1.0
	 */

	/**
	 * Constructs a new TelephonyApi. 
	 * @alias module:purecloud-platform-client-v2/api/TelephonyApi
	 * @class
	 * @param {module:purecloud-platform-client-v2/ApiClient} apiClient Optional API client implementation to use,
	 * default to {@link module:purecloud-platform-client-v2/ApiClient#instance} if unspecified.
	 */
	constructor(apiClient) {
		this.apiClient = apiClient || ApiClient.instance;
	}


	/**
	 * Deletes a caller id group.
	 * 
	 * @param {String} callerIdGroupId caller id group id
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	deleteTelephonyCalleridgroup(callerIdGroupId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'callerIdGroupId' is set
		if (callerIdGroupId === undefined || callerIdGroupId === null || callerIdGroupId === '') {
			throw 'Missing the required parameter "callerIdGroupId" when calling deleteTelephonyCalleridgroup';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/calleridgroups/{callerIdGroupId}', 
			'DELETE', 
			{ 'callerIdGroupId': callerIdGroupId },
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
	 * Delete a link
	 * 
	 * @param {String} targetOrganizationId targetOrganizationId
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	deleteTelephonyOrganizationLinkTargetOrganizationId(targetOrganizationId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'targetOrganizationId' is set
		if (targetOrganizationId === undefined || targetOrganizationId === null || targetOrganizationId === '') {
			throw 'Missing the required parameter "targetOrganizationId" when calling deleteTelephonyOrganizationLinkTargetOrganizationId';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/organization/link/{targetOrganizationId}', 
			'DELETE', 
			{ 'targetOrganizationId': targetOrganizationId },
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
	 * Get an agent's greetings.
	 * 
	 * @param {String} agentId User ID
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyAgentGreetings(agentId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'agentId' is set
		if (agentId === undefined || agentId === null || agentId === '') {
			throw 'Missing the required parameter "agentId" when calling getTelephonyAgentGreetings';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/agents/{agentId}/greetings', 
			'GET', 
			{ 'agentId': agentId },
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
	 * Get the agent's own greetings.
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyAgentsGreetingsMe(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/agents/greetings/me', 
			'GET', 
			{  },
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
	 * Gets a caller id group.
	 * 
	 * @param {String} callerIdGroupId caller id group id
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyCalleridgroup(callerIdGroupId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'callerIdGroupId' is set
		if (callerIdGroupId === undefined || callerIdGroupId === null || callerIdGroupId === '') {
			throw 'Missing the required parameter "callerIdGroupId" when calling getTelephonyCalleridgroup';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/calleridgroups/{callerIdGroupId}', 
			'GET', 
			{ 'callerIdGroupId': callerIdGroupId },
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
	 * Lists caller id groups.
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {Number} opts.pageSize Page size (default to 100)
	 * @param {Number} opts.pageNumber Page number (default to 1)
	 * @param {Array.<String>} opts.divisionId List of divisionIds on which to filter.
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyCalleridgroups(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/calleridgroups', 
			'GET', 
			{  },
			{ 'pageSize': opts['pageSize'],'pageNumber': opts['pageNumber'],'divisionId': this.apiClient.buildCollectionParam(opts['divisionId'], 'multi') },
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
	 * Gets current user's effective list of caller ids.
	 * Caller IDs are aggregated from all assigned caller ID groups, DIDs, and extensions, as well as all directory groups the user is a member of that have the includeGroupNumberInUserCallerIdLists property set to true
	 * @param {Object} opts Optional parameters
	 * @param {Number} opts.pageSize Page size (default to 100)
	 * @param {Number} opts.pageNumber Page number (default to 1)
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyCalleridgroupsEffectiveMe(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/calleridgroups/effective/me', 
			'GET', 
			{  },
			{ 'pageSize': opts['pageSize'],'pageNumber': opts['pageNumber'] },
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
	 * Get the concurrent call metrics for a given organization.
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {Object} opts.metricType Flag to indicate metric type to fetch. (default to cloud)
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyCallsMetrics(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/calls/metrics', 
			'GET', 
			{  },
			{ 'metricType': opts['metricType'] },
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
	 * Retrieve the list of AWS regions media can stream through.
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyMediaregions(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/mediaregions', 
			'GET', 
			{  },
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
	 * Get Number Routings by organizationId
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {String} opts.before The cursor that points to the start of the set of entities that has been returned.
	 * @param {String} opts.after The cursor that points to the end of the set of entities that has been returned.
	 * @param {String} opts.pageSize Number of entities to return. Maximum of 200.
	 * @param {String} opts.numberId numberId
	 * @param {String} opts.activeRoutingOrganizationId activeRoutingOrganizationId
	 * @param {String} opts.ownerOrganizationId ownerOrganizationId
	 * @param {Object} opts.status status
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyNumbersRouting(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/numbers/routing', 
			'GET', 
			{  },
			{ 'before': opts['before'],'after': opts['after'],'pageSize': opts['pageSize'],'numberId': opts['numberId'],'activeRoutingOrganizationId': opts['activeRoutingOrganizationId'],'ownerOrganizationId': opts['ownerOrganizationId'],'status': opts['status'] },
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
	 * Get organization links
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyOrganizationLink(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/organization/link', 
			'GET', 
			{  },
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
	 * Get all the replica regions by primary region
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyOrganizationLinkRegions(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/organization/link/regions', 
			'GET', 
			{  },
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
	 * Get prefixes
	 * 
	 * @param {Object} type Filter by prefix type
	 * @param {Object} opts Optional parameters
	 * @param {String} opts.before The cursor that points to the start of the set of entities that has been returned.
	 * @param {String} opts.after The cursor that points to the end of the set of entities that has been returned.
	 * @param {String} opts.pageSize Number of entities to return. Maximum of 200.
	 * @param {String} opts.prefix Filter by phone number prefix
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyPrefixes(type, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'type' is set
		if (type === undefined || type === null) {
			throw 'Missing the required parameter "type" when calling getTelephonyPrefixes';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/prefixes', 
			'GET', 
			{  },
			{ 'before': opts['before'],'after': opts['after'],'pageSize': opts['pageSize'],'prefix': opts['prefix'],'type': type },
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
	 * Simulate call to test fraud prefix functionality
	 * 
	 * @param {String} _number Phone number to simulate
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonyPrefixesSimulateCall(_number, opts) { 
		opts = opts || {};
		
		// verify the required parameter '_number' is set
		if (_number === undefined || _number === null) {
			throw 'Missing the required parameter "_number" when calling getTelephonyPrefixesSimulateCall';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/prefixes/simulate/call', 
			'GET', 
			{  },
			{ 'number': _number },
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
	 * Get the global telephony configuration.
	 * 
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonySettings(opts) { 
		opts = opts || {};
		

		return this.apiClient.callApi(
			'/api/v2/telephony/settings', 
			'GET', 
			{  },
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
	 * Get a SIP message.
	 * Get the raw form of the SIP message
	 * @param {String} conversationId Conversation id
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonySipmessagesConversation(conversationId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'conversationId' is set
		if (conversationId === undefined || conversationId === null || conversationId === '') {
			throw 'Missing the required parameter "conversationId" when calling getTelephonySipmessagesConversation';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/sipmessages/conversations/{conversationId}', 
			'GET', 
			{ 'conversationId': conversationId },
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
	 * Get SIP headers.
	 * Get parsed SIP headers. Returns specific headers if key query parameters are added.
	 * @param {String} conversationId Conversation id
	 * @param {Object} opts Optional parameters
	 * @param {Array.<String>} opts.keys comma-separated list of header identifiers to query. e.g. ruri,to,from
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonySipmessagesConversationHeaders(conversationId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'conversationId' is set
		if (conversationId === undefined || conversationId === null || conversationId === '') {
			throw 'Missing the required parameter "conversationId" when calling getTelephonySipmessagesConversationHeaders';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/sipmessages/conversations/{conversationId}/headers', 
			'GET', 
			{ 'conversationId': conversationId },
			{ 'keys': this.apiClient.buildCollectionParam(opts['keys'], 'multi') },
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
	 * Fetch SIP metadata
	 * Fetch SIP metadata that matches a given parameter. If exactMatch is passed as a parameter only sip records that have exactly that value will be returned. For example, some records contain conversationId but not all relevant records for that call may contain the conversationId so only a partial view of the call will be reflected
	 * @param {Date} dateStart Start date of the search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
	 * @param {Date} dateEnd End date of the search. Date time is represented as an ISO-8601 string. For example: yyyy-MM-ddTHH:mm:ss[.mmm]Z
	 * @param {Object} opts Optional parameters
	 * @param {String} opts.callId unique identification of the placed call
	 * @param {String} opts.toUser User to who the call was placed
	 * @param {String} opts.fromUser user who placed the call
	 * @param {String} opts.conversationId Unique identification of the conversation
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonySiptraces(dateStart, dateEnd, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'dateStart' is set
		if (dateStart === undefined || dateStart === null) {
			throw 'Missing the required parameter "dateStart" when calling getTelephonySiptraces';
		}
		// verify the required parameter 'dateEnd' is set
		if (dateEnd === undefined || dateEnd === null) {
			throw 'Missing the required parameter "dateEnd" when calling getTelephonySiptraces';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/siptraces', 
			'GET', 
			{  },
			{ 'callId': opts['callId'],'toUser': opts['toUser'],'fromUser': opts['fromUser'],'conversationId': opts['conversationId'],'dateStart': dateStart,'dateEnd': dateEnd },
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
	 * Get signed S3 URL for a pcap download
	 * 
	 * @param {String} downloadId unique id for the downloaded file in S3
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	getTelephonySiptracesDownloadDownloadId(downloadId, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'downloadId' is set
		if (downloadId === undefined || downloadId === null || downloadId === '') {
			throw 'Missing the required parameter "downloadId" when calling getTelephonySiptracesDownloadDownloadId';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/siptraces/download/{downloadId}', 
			'GET', 
			{ 'downloadId': downloadId },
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
	 * Approving a requested link
	 * 
	 * @param {String} requestingOrganizationId requestingOrganizationId
	 * @param {Object} body Approval request body
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	patchTelephonyOrganizationLinkApproveRequestingOrganizationId(requestingOrganizationId, body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'requestingOrganizationId' is set
		if (requestingOrganizationId === undefined || requestingOrganizationId === null || requestingOrganizationId === '') {
			throw 'Missing the required parameter "requestingOrganizationId" when calling patchTelephonyOrganizationLinkApproveRequestingOrganizationId';
		}
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling patchTelephonyOrganizationLinkApproveRequestingOrganizationId';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/organization/link/approve/{requestingOrganizationId}', 
			'PATCH', 
			{ 'requestingOrganizationId': requestingOrganizationId },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Creates a caller id group.
	 * 
	 * @param {Object} body Caller ID Group
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonyCalleridgroups(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling postTelephonyCalleridgroups';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/calleridgroups', 
			'POST', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Searches caller id groups.
	 * 
	 * @param {Object} body Search request options
	 * @param {Object} opts Optional parameters
	 * @param {Array.<String>} opts.divisionId List of divisionIds on which to filter.
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonyCalleridgroupsSearch(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling postTelephonyCalleridgroupsSearch';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/calleridgroups/search', 
			'POST', 
			{  },
			{ 'divisionId': this.apiClient.buildCollectionParam(opts['divisionId'], 'multi') },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Update the routing of numbers for one or multiple organizations
	 * 
	 * @param {Array.<Object>} body drRoutingList
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonyNumbersRouting(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling postTelephonyNumbersRouting';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/numbers/routing', 
			'POST', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Re-route all numbers on an organization
	 * 
	 * @param {Object} body Value for all routing request body
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonyNumbersRoutingAll(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling postTelephonyNumbersRoutingAll';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/numbers/routing/all', 
			'POST', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Reset routing for organization
	 * 
	 * @param {Object} body Value for bulk routing request body
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonyNumbersRoutingReset(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling postTelephonyNumbersRoutingReset';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/numbers/routing/reset', 
			'POST', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Create a link with an organization
	 * 
	 * @param {Object} body CreateLinkOrg body
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonyOrganizationLink(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling postTelephonyOrganizationLink';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/organization/link', 
			'POST', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Bulk save prefixes
	 * 
	 * @param {Object} body Bulk save request with list of prefixes
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonyPrefixesBulk(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling postTelephonyPrefixesBulk';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/prefixes/bulk', 
			'POST', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Request a download of a pcap file to S3
	 * 
	 * @param {Object} sIPSearchPublicRequest 
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	postTelephonySiptracesDownload(sIPSearchPublicRequest, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'sIPSearchPublicRequest' is set
		if (sIPSearchPublicRequest === undefined || sIPSearchPublicRequest === null) {
			throw 'Missing the required parameter "sIPSearchPublicRequest" when calling postTelephonySiptracesDownload';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/siptraces/download', 
			'POST', 
			{  },
			{  },
			{  },
			{  },
			sIPSearchPublicRequest, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Updates an agent's greetings.
	 * 
	 * @param {String} agentId User ID
	 * @param {Object} body Agent Greeting
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	putTelephonyAgentGreetings(agentId, body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'agentId' is set
		if (agentId === undefined || agentId === null || agentId === '') {
			throw 'Missing the required parameter "agentId" when calling putTelephonyAgentGreetings';
		}
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling putTelephonyAgentGreetings';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/agents/{agentId}/greetings', 
			'PUT', 
			{ 'agentId': agentId },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Updates the agent's own greetings.
	 * 
	 * @param {Object} body Agent Greeting
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	putTelephonyAgentsGreetingsMe(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling putTelephonyAgentsGreetingsMe';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/agents/greetings/me', 
			'PUT', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Updates a caller id group.
	 * 
	 * @param {String} callerIdGroupId caller id group id
	 * @param {Object} body Caller ID Group
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	putTelephonyCalleridgroup(callerIdGroupId, body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'callerIdGroupId' is set
		if (callerIdGroupId === undefined || callerIdGroupId === null || callerIdGroupId === '') {
			throw 'Missing the required parameter "callerIdGroupId" when calling putTelephonyCalleridgroup';
		}
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling putTelephonyCalleridgroup';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/calleridgroups/{callerIdGroupId}', 
			'PUT', 
			{ 'callerIdGroupId': callerIdGroupId },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

	/**
	 * Update the global telephony configuration.
	 * 
	 * @param {Object} body Telephony
	 * @param {Object} opts Optional parameters
	 * @param {Object.<string, string>} opts.customHeaders Per-request HTTP headers
	 */
	putTelephonySettings(body, opts) { 
		opts = opts || {};
		
		// verify the required parameter 'body' is set
		if (body === undefined || body === null) {
			throw 'Missing the required parameter "body" when calling putTelephonySettings';
		}

		return this.apiClient.callApi(
			'/api/v2/telephony/settings', 
			'PUT', 
			{  },
			{  },
			{  },
			{  },
			body, 
			['PureCloud OAuth'], 
			['application/json'],
			['application/json'],
			opts['customHeaders']
		);
	}

}


export default TelephonyApi;
