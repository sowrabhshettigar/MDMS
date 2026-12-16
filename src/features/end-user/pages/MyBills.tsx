import { getBills } from "../services/bills.api";
import { useEffect, useState } from "react";
import type { Bill } from "../types/types";

export default function MyBills() {
  const [bills, setBills] = useState<Bill[]>([]);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const response = await getBills();
        setBills(response.data);
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    };
    fetchBills();
  }, []);

  return (
    <div>
      <h1>My Bills</h1>
      <table>
        <thead>
          <tr>
            <th>Month</th>
            <th>Amount</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <tr key={bill.id}>
              <td>{bill.month}</td>
              <td>{bill.amount}</td>
              <td>{bill.dueDate}</td>
              <td>{bill.status}</td>
              <td>
                <button>View Details</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
