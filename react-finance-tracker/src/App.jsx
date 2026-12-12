import { useState, useEffect } from 'react';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_tracker_eu');
    return saved ? JSON.parse(saved) : [
      { id: 1, description: 'Stipendio / Freelance', amount: 1850, type: 'income' },
      { id: 2, description: 'Affitto & Bollette', amount: 550, type: 'expense' }
    ];
  });

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');

  useEffect(() => {
    localStorage.setItem('finance_tracker_eu', JSON.stringify(transactions));
  }, [transactions]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount || Number(amount) <= 0) return;

    const newTransaction = {
      id: Date.now(),
      description: description.trim(),
      amount: parseFloat(amount),
      type
    };

    setTransactions([newTransaction, ...transactions]);
    setDescription('');
    setAmount('');
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const formatEuro = (val) =>
    new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(val);

  return (
    <div className="container">
      <header>
        <h1>FinanceTracker EU</h1>
        <span>Gestione Spese & Entrate</span>
      </header>

      <section className="summary-grid">
        <div className="card">
          <span>Entrate (Receitas)</span>
          <strong className="income">{formatEuro(totalIncome)}</strong>
        </div>
        <div className="card">
          <span>Uscite (Despesas)</span>
          <strong className="expense">{formatEuro(totalExpense)}</strong>
        </div>
        <div className="card">
          <span>Saldo Attuale</span>
          <strong className="balance">{formatEuro(balance)}</strong>
        </div>
      </section>

      <form className="form-box" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Descrizione (es. Spesa, Affitto, Stipendio)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Importo (€)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Entrata (+)</option>
          <option value="expense">Uscita (-)</option>
        </select>
        <button type="submit">Aggiungi</button>
      </form>

      <ul className="transaction-list">
        {transactions.map((item) => (
          <li
            key={item.id}
            className={`transaction-item ${item.type === 'income' ? 'in' : 'out'}`}
          >
            <div>
              <strong>{item.description}</strong>
            </div>
            <div>
              <span className={item.type === 'income' ? 'income' : 'expense'}>
                {item.type === 'income' ? '+ ' : '- '}
                {formatEuro(item.amount)}
              </span>
              <button
                className="delete-btn"
                onClick={() => handleDelete(item.id)}
                title="Elimina"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}