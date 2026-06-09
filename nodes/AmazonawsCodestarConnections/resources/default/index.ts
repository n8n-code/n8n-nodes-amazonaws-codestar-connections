import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Connection",
					"value": "Create Connection",
					"action": "Create Connection",
					"description": "Creates a connection that can then be given to other AWS services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection"
						}
					}
				},
				{
					"name": "Create Host",
					"value": "Create Host",
					"action": "Create Host",
					"description": "<p>Creates a resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost"
						}
					}
				},
				{
					"name": "Delete Connection",
					"value": "Delete Connection",
					"action": "Delete Connection",
					"description": "The connection to be deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection"
						}
					}
				},
				{
					"name": "Delete Host",
					"value": "Delete Host",
					"action": "Delete Host",
					"description": "<p>The host to be deleted. Before you delete a host, all connections associated to the host must be deleted.</p> <note> <p>A host cannot be deleted if it is in the VPC_CONFIG_INITIALIZING or VPC_CONFIG_DELETING state.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost"
						}
					}
				},
				{
					"name": "Get Connection",
					"value": "Get Connection",
					"action": "Get Connection",
					"description": "Returns the connection ARN and details such as status, owner, and provider type.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection"
						}
					}
				},
				{
					"name": "Get Host",
					"value": "Get Host",
					"action": "Get Host",
					"description": "Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost"
						}
					}
				},
				{
					"name": "List Connections",
					"value": "List Connections",
					"action": "List Connections",
					"description": "Lists the connections associated with your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections"
						}
					}
				},
				{
					"name": "List Hosts",
					"value": "List Hosts",
					"action": "List Hosts",
					"description": "Lists the hosts associated with your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Gets the set of key-value pairs (metadata) that are used to manage the resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from an AWS resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource"
						}
					}
				},
				{
					"name": "Update Host",
					"value": "Update Host",
					"action": "Update Host",
					"description": "Updates a specified host with the provided configurations.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Create Connection",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "Provider Type",
			"name": "ProviderType",
			"type": "options",
			"default": "Bitbucket",
			"description": "The name of the external provider where your third-party code repository is configured.",
			"options": [
				{
					"name": "Bitbucket",
					"value": "Bitbucket"
				},
				{
					"name": "Git Hub",
					"value": "GitHub"
				},
				{
					"name": "Git Hub Enterprise Server",
					"value": "GitHubEnterpriseServer"
				}
			],
			"routing": {
				"send": {
					"property": "ProviderType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Name",
			"name": "ConnectionName",
			"type": "string",
			"default": "",
			"description": "The name of the connection to be created. The name must be unique in the calling AWS account.",
			"routing": {
				"send": {
					"property": "ConnectionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The key-value pair to use when tagging the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "Host Arn",
			"name": "HostArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the host associated with the connection to be created.",
			"routing": {
				"send": {
					"property": "HostArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Create Host",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the host to be created. The name must be unique in the calling AWS account.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Type",
			"name": "ProviderType",
			"type": "options",
			"default": "Bitbucket",
			"description": "The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.",
			"options": [
				{
					"name": "Bitbucket",
					"value": "Bitbucket"
				},
				{
					"name": "Git Hub",
					"value": "GitHub"
				},
				{
					"name": "Git Hub Enterprise Server",
					"value": "GitHubEnterpriseServer"
				}
			],
			"routing": {
				"send": {
					"property": "ProviderType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Endpoint",
			"name": "ProviderEndpoint",
			"type": "string",
			"default": "",
			"description": "The endpoint of the infrastructure to be represented by the host after it is created.",
			"routing": {
				"send": {
					"property": "ProviderEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"displayName": "Vpc Configuration",
			"name": "VpcConfiguration",
			"type": "json",
			"default": "{\n  \"SubnetIds\": {},\n  \"SecurityGroupIds\": {},\n  \"TlsCertificate\": {}\n}",
			"description": "The VPC configuration to be provisioned for the host. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.",
			"routing": {
				"send": {
					"property": "VpcConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Host"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Delete Connection",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Arn",
			"name": "ConnectionArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the connection to be deleted.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>",
			"routing": {
				"send": {
					"property": "ConnectionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Host"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Delete Host",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Host"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Host Arn",
			"name": "HostArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the host to be deleted.",
			"routing": {
				"send": {
					"property": "HostArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Host"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Host"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Get Connection",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Connection Arn",
			"name": "ConnectionArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a connection.",
			"routing": {
				"send": {
					"property": "ConnectionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Host"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Get Host",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Host"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Host Arn",
			"name": "HostArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the requested host.",
			"routing": {
				"send": {
					"property": "HostArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Host"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Host"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 List Connections",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "Provider Type Filter",
			"name": "ProviderTypeFilter",
			"type": "options",
			"default": "Bitbucket",
			"description": "Filters the list of connections to those associated with a specified provider, such as Bitbucket.",
			"options": [
				{
					"name": "Bitbucket",
					"value": "Bitbucket"
				},
				{
					"name": "Git Hub",
					"value": "GitHub"
				},
				{
					"name": "Git Hub Enterprise Server",
					"value": "GitHubEnterpriseServer"
				}
			],
			"routing": {
				"send": {
					"property": "ProviderTypeFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "Host Arn Filter",
			"name": "HostArnFilter",
			"type": "string",
			"default": "",
			"description": "Filters the list of connections to those associated with a specified host.",
			"routing": {
				"send": {
					"property": "HostArnFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token that was returned from the previous <code>ListConnections</code> call, which can be used to return the next set of connections in the list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Connections"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosts"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 List Hosts",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosts"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token that was returned from the previous <code>ListHosts</code> call, which can be used to return the next set of hosts in the list.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hosts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 List Tags For Resource",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Tag Resource",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags you want to modify or add to the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Untag Resource",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource to remove tags from.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of keys for the tags to be removed from the resource.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Host"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost",
			"type": "options",
			"options": [
				{
					"name": "Com Amazonaws Codestar Connections Code Star Connections 20191201 Update Host",
					"value": "com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Host"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Host Arn",
			"name": "HostArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the host to be updated.",
			"routing": {
				"send": {
					"property": "HostArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Host"
					]
				}
			}
		},
		{
			"displayName": "Provider Endpoint",
			"name": "ProviderEndpoint",
			"type": "string",
			"default": "",
			"description": "The URL or endpoint of the host to be updated.",
			"routing": {
				"send": {
					"property": "ProviderEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Host"
					]
				}
			}
		},
		{
			"displayName": "Vpc Configuration",
			"name": "VpcConfiguration",
			"type": "json",
			"default": "{\n  \"SubnetIds\": {},\n  \"SecurityGroupIds\": {},\n  \"TlsCertificate\": {}\n}",
			"description": "The VPC configuration of the host to be updated. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.",
			"routing": {
				"send": {
					"property": "VpcConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Host"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Host"
					]
				}
			}
		},
];
