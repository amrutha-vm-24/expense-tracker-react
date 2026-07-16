import "../styles/transactionTable.css";

function TransactionTable() {

    const transactions = [
        {
            id: 1,
            date: "12-Jul-2026",
            category: "Salary",
            type: "Income",
            amount: "₹40,000"
        },
        {
            id: 2,
            date: "13-Jul-2026",
            category: "Food",
            type: "Expense",
            amount: "₹500"
        },
        {
            id: 3,
            date: "14-Jul-2026",
            category: "Shopping",
            type: "Expense",
            amount: "₹2,000"
        }
    ];

    return (

        <div className="transaction-card">

            <h4 className="mb-3">
                Recent Transactions
            </h4>

            <table className="table table-hover">

                <thead className="table-dark">

                    <tr>
                        <th>Date</th>
                        <th>Category</th>
                        <th>Type</th>
                        <th>Amount</th>
                    </tr>

                </thead>

                <tbody>

                    {transactions.map((item) => (

                        <tr key={item.id}>

                            <td>{item.date}</td>

                            <td>{item.category}</td>

                            <td>{item.type}</td>

                            <td>{item.amount}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );
}

export default TransactionTable;