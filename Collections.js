import http from 'k6/http';
import { check, sleep } from 'k6';

// export let options = {
//   stages: [
//     { duration: '30s', target: 10 },  // Warm-up
//     { duration: '50m', target: 10 }, // Peak load
//     { duration: '30s', target: 0 },   // Ramp-down
//   ],
// };

// ** Load Testing Configuration **
export const options = {
  stages: [
    { duration: '2m', target: 100 }, // ramp to 100 VUs
    { duration: '10m', target: 100 }, // hold 100 VUs (steady-state)
    { duration: '2m', target: 0 }, // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% under 500ms
    http_req_failed: ['rate<0.01'],   // <1% failures
  }
};





//export let options = {
  //vus: 20,  
 // duration: '5m',        
  //iterations: 10000,
//};


function generateUniqueReference() {
  return 'ref-' + Math.floor(Math.random() * 1000000000);
}

function getTimestamp() {
  return Date.now(); 
}

export default function () {
  const finalPayload = JSON.stringify({
    "transaction": {
      "reference": generateUniqueReference(),
      "amount": 100,
      "currency": "KES",
      "description": "Test description",
      "timestamp": "2025-09-09T12:56:45.084Z"
    },
    "originator": {
      "msisdn": "254712345678",
      "channel": "USSD",
      "country": "KE",
      "name": "John Doe",
      "purpose": "Salary payment"
    },
    "recipient": {
      "service_code": "MOCK_MPESA_COL",
      "invoice_number": "3456789987654",
      "reference": "INVJMA01",
      "account": "254712345678"
    },
    "callback_url": "https://www.google.com",
    "meta": {
      "note": "This info is returned as part of the callback",
      "agent_id": "AGENT456"
    }
   });
   

  const finalHeaders = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer +gXkgu1Av2QwgBxAdcrZogfJKPIy+thcRK824JPW1w8YcxSJh/VQdAkmoST0hnF2rfMoS1Ly/dV17We6SKCPGgHLe7jMJ2ENqWdJNaLPXISGkG7rS8S8TkGoEK0eSmSPHgnScHSFClVDJxFI5nLEF9DenGO6XhvA8i01Yo6pae0=',
  };

  
 // let finalResponse = http.post( `http://192.168.100.13:8085/payments-api-service/v1/collections`, finalPayload,  { headers: finalHeaders }

  let finalResponse = http.post( `https://payments-api.dev.pockets-pay.com/payments-api-service/v1/collections`, finalPayload,  { headers: finalHeaders }
  );

 //console.log('Final Response Body:', finalResponse.body);
if (finalResponse.status !== 202) {
    //console.log(`Unexpected status code: ${finalResponse.status}`);
    console.log(`Response body: ${finalResponse.body}`);
  }
  check(finalResponse, {
    'final request status is 202': (r) => r.status === 202,
  });

  sleep(1);

}
