import http from 'k6/http';
import { check, sleep } from 'k6';

// Pwede mong baguhin ang URL dito depende sa test environment niyo (e.g., staging, dev)
const BASE_URL = 'https://boxo-storefront.com';

export const options = {
  // Naka-default muna sa 10 users para sa local testing mo
  vus: 10,
  duration: '30s',
  
  // Naglagay na rin ako ng Thresholds para mag-fail ang test kapag sumabog ang server (500/502 errors)
  thresholds: {
    http_req_failed: ['rate<0.05'], // Dapat mababa sa 5% ang totoong error ng server
  },
};

export default function () {
  // 'redirects: 0' para hindi automatic mag-redirect ang k6. 
  // Mas madali nating mabe-verify kung hinarang ng Queue ang user base sa Status Code (301/302).
  const res = http.get(BASE_URL, { redirects: 0 });

  // Dito natin iche-check kung sumusunod ang system sa Requirements ng Demo
  check(res, {
    // REQ 2: Nakapasok ba sa storefront nang normal?
    'Passed directly to storefront (Status 200)': (r) => r.status === 200,
    
    // REQ 1 & 2: Kung puno na, sinalo ba at nire-redirect sa Queue page?
    'Redirected to queue page (Status 3xx)': (r) => r.status >= 300 && r.status < 400,
    
    // Dagdag na check kung tama ang redirect location (dapat may salitang 'queue' sa URL headers)
    'Redirect location is queue path': (r) => {
      const location = r.headers['Location'] || '';
      return location.includes('/queue');
    },
  });

  // REQ 4: Isipin natin na nag-aantay lang ang user sa page (hindi nag-re-refresh)
  // Mag-aantay ang bawat Virtual User ng 2 hanggang 5 seconds bago matapos ang iteration
  sleep(Math.random() * 3 + 2);
}