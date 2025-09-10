// This file stores the contract address and ABI for easy access throughout the application.

export const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;

export const contractAbi = [
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_receiptId",
				"type": "string"
			},
			{
				"internalType": "bytes32",
				"name": "_metaHash",
				"type": "bytes32"
			},
			{
				"internalType": "string",
				"name": "_beneficiaryId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_dealerId",
				"type": "string"
			}
		],
		"name": "anchorReceipt",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_receiptId",
				"type": "string"
			}
		],
		"name": "confirmReceipt",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "receiptId",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "enum RationChain.Status",
				"name": "newStatus",
				"type": "uint8"
			}
		],
		"name": "DisputeResolved",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_receiptId",
				"type": "string"
			}
		],
		"name": "flagReceipt",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "grantRole",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "receiptId",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "bytes32",
				"name": "metaHash",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "string",
				"name": "beneficiaryId",
				"type": "string"
			}
		],
		"name": "ReceiptAnchored",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "receiptId",
				"type": "string"
			},
			{
				"indexed": true,
				"internalType": "string",
				"name": "beneficiaryId",
				"type": "string"
			}
		],
		"name": "ReceiptConfirmed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "string",
				"name": "receiptId",
				"type": "string"
			},
			{
				"indexed": true,
				"internalType": "string",
				"name": "beneficiaryId",
				"type": "string"
			}
		],
		"name": "ReceiptFlagged",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_receiptId",
				"type": "string"
			},
			{
				"internalType": "bool",
				"name": "_isValid",
				"type": "bool"
			}
		],
		"name": "resolveDispute",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "revokeRole",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "RoleGranted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "account",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "RoleRevoked",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "allReceiptIds",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "COORDINATOR_ROLE",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "DEFAULT_ADMIN_ROLE",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_receiptId",
				"type": "string"
			}
		],
		"name": "getReceipt",
		"outputs": [
			{
				"internalType": "string",
				"name": "receiptId",
				"type": "string"
			},
			{
				"internalType": "bytes32",
				"name": "metaHash",
				"type": "bytes32"
			},
			{
				"internalType": "enum RationChain.Status",
				"name": "status",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "beneficiaryId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "dealerId",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_index",
				"type": "uint256"
			}
		],
		"name": "getReceiptIdByIndex",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getTotalReceipts",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "role",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "hasRole",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"name": "receipts",
		"outputs": [
			{
				"internalType": "string",
				"name": "receiptId",
				"type": "string"
			},
			{
				"internalType": "bytes32",
				"name": "metaHash",
				"type": "bytes32"
			},
			{
				"internalType": "enum RationChain.Status",
				"name": "status",
				"type": "uint8"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "beneficiaryId",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "dealerId",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
] as const;
