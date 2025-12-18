// trading-journal.js - Trading Journal with LocalStorage

document.addEventListener('DOMContentLoaded', function() {
    initTradingJournal();
});

function initTradingJournal() {
    const saveTradeBtn = document.getElementById('saveTrade');
    const clearJournalBtn = document.getElementById('clearJournal');
    const exportJournalBtn = document.getElementById('exportJournal');
    
    // Initialize journal
    loadTradesFromStorage();
    updateJournalStats();
    
    // Event listeners
    if (saveTradeBtn) {
        saveTradeBtn.addEventListener('click', saveTrade);
    }
    
    if (clearJournalBtn) {
        clearJournalBtn.addEventListener('click', clearJournal);
    }
    
    if (exportJournalBtn) {
        exportJournalBtn.addEventListener('click', exportJournalToCSV);
    }
    
    // Load trades from localStorage
    function loadTradesFromStorage() {
        const trades = JSON.parse(localStorage.getItem('tradingJournalTrades')) || [];
        renderTradesTable(trades);
        updateTradeCount(trades.length);
        return trades;
    }
    
    // Save trade to localStorage
    function saveTrade() {
        const tradeDate = document.getElementById('tradeDate').value;
        const tradeAsset = document.getElementById('tradeAsset').value;
        const tradeType = document.getElementById('tradeType').value;
        const tradeResult = document.getElementById('tradeResult').value;
        const tradeNotes = document.getElementById('tradeNotes').value;
        const tradeRisk = parseFloat(document.getElementById('tradeRisk').value) || 0;
        const tradeReward = parseFloat(document.getElementById('tradeReward').value) || 0;
        
        // Validate inputs
        if (!tradeDate) {
            alert('Please select a date for the trade.');
            return;
        }
        
        if (!tradeNotes.trim()) {
            alert('Please add notes about the trade.');
            return;
        }
        
        // Create trade object
        const trade = {
            id: Date.now(),
            date: tradeDate,
            asset: tradeAsset,
            type: tradeType,
            result: tradeResult,
            notes: tradeNotes,
            risk: tradeRisk,
            reward: tradeReward,
            rrRatio: tradeReward > 0 && tradeRisk > 0 ? (tradeReward / tradeRisk).toFixed(2) : '0'
        };
        
        // Get existing trades
        let trades = JSON.parse(localStorage.getItem('tradingJournalTrades')) || [];
        
        // Add new trade
        trades.push(trade);
        
        // Sort by date (newest first)
        trades.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        // Save to localStorage
        localStorage.setItem('tradingJournalTrades', JSON.stringify(trades));
        
        // Update UI
        renderTradesTable(trades);
        updateTradeCount(trades.length);
        updateJournalStats();
        
        // Clear form
        document.getElementById('tradeNotes').value = '';
        document.getElementById('tradeRisk').value = '50';
        document.getElementById('tradeReward').value = '100';
        
        // Show success message
        alert('Trade saved successfully to your journal!');
    }
    
    // Render trades table
    function renderTradesTable(trades) {
        const tableBody = document.getElementById('journalTableBody');
        if (!tableBody) return;
        
        // Clear existing rows except the empty row
        const emptyRow = tableBody.querySelector('.empty-row');
        tableBody.innerHTML = '';
        
        if (trades.length === 0) {
            if (emptyRow) tableBody.appendChild(emptyRow);
            return;
        }
        
        // Add trade rows
        trades.forEach(trade => {
            const row = document.createElement('tr');
            
            // Date cell
            const dateCell = document.createElement('td');
            const dateObj = new Date(trade.date);
            dateCell.textContent = dateObj.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });
            row.appendChild(dateCell);
            
            // Asset cell
            const assetCell = document.createElement('td');
            assetCell.textContent = trade.asset;
            row.appendChild(assetCell);
            
            // Type cell
            const typeCell = document.createElement('td');
            typeCell.textContent = trade.type;
            typeCell.style.color = trade.type === 'BUY' ? 'var(--accent-green)' : 'var(--accent-red)';
            typeCell.style.fontWeight = '600';
            row.appendChild(typeCell);
            
            // Result cell
            const resultCell = document.createElement('td');
            resultCell.textContent = trade.result;
            if (trade.result === 'WIN') {
                resultCell.style.color = 'var(--accent-green)';
                resultCell.style.fontWeight = '600';
            } else if (trade.result === 'LOSS') {
                resultCell.style.color = 'var(--accent-red)';
                resultCell.style.fontWeight = '600';
            }
            row.appendChild(resultCell);
            
            // Risk-Reward cell
            const rrCell = document.createElement('td');
            rrCell.textContent = `1:${trade.rrRatio}`;
            row.appendChild(rrCell);
            
            // Notes cell
            const notesCell = document.createElement('td');
            notesCell.textContent = trade.notes.length > 50 ? trade.notes.substring(0, 50) + '...' : trade.notes;
            notesCell.title = trade.notes;
            row.appendChild(notesCell);
            
            // Add delete button
            const actionCell = document.createElement('td');
            const deleteBtn = document.createElement('button');
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.className = 'btn btn-small';
            deleteBtn.style.padding = '0.25rem 0.5rem';
            deleteBtn.style.fontSize = '0.75rem';
            deleteBtn.onclick = function() {
                if (confirm('Delete this trade?')) {
                    deleteTrade(trade.id);
                }
            };
            actionCell.appendChild(deleteBtn);
            row.appendChild(actionCell);
            
            tableBody.appendChild(row);
        });
    }
    
    // Delete trade
    function deleteTrade(tradeId) {
        let trades = JSON.parse(localStorage.getItem('tradingJournalTrades')) || [];
        trades = trades.filter(trade => trade.id !== tradeId);
        localStorage.setItem('tradingJournalTrades', JSON.stringify(trades));
        
        renderTradesTable(trades);
        updateTradeCount(trades.length);
        updateJournalStats();
    }
    
    // Clear all trades
    function clearJournal() {
        if (confirm('Are you sure you want to delete ALL trades from your journal? This cannot be undone.')) {
            localStorage.removeItem('tradingJournalTrades');
            renderTradesTable([]);
            updateTradeCount(0);
            updateJournalStats();
            alert('All trades have been deleted from your journal.');
        }
    }
    
    // Export to CSV
    function exportJournalToCSV() {
        const trades = JSON.parse(localStorage.getItem('tradingJournalTrades')) || [];
        
        if (trades.length === 0) {
            alert('No trades to export. Add some trades first.');
            return;
        }
        
        // Create CSV headers
        let csv = 'Date,Asset,Type,Result,Risk,Reward,R:R Ratio,Notes\n';
        
        // Add trade data
        trades.forEach(trade => {
            const row = [
                trade.date,
                trade.asset,
                trade.type,
                trade.result,
                trade.risk,
                trade.reward,
                `1:${trade.rrRatio}`,
                `"${trade.notes.replace(/"/g, '""')}"`
            ];
            csv += row.join(',') + '\n';
        });
        
        // Create download link
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `trading-journal-${new Date().toISOString().split('T')[0]}.csv`;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        alert(`Exported ${trades.length} trades to CSV file.`);
    }
    
    // Update trade count
    function updateTradeCount(count) {
        const tradeCountElement = document.getElementById('tradeCount');
        if (tradeCountElement) {
            tradeCountElement.textContent = count;
        }
    }
    
    // Update journal statistics
    function updateJournalStats() {
        const trades = JSON.parse(localStorage.getItem('tradingJournalTrades')) || [];
        
        if (trades.length === 0) {
            document.getElementById('winRate').textContent = '0%';
            document.getElementById('totalProfit').textContent = '$0';
            document.getElementById('bestTrade').textContent = '$0';
            document.getElementById('avgRR').textContent = '0:0';
            return;
        }
        
        // Calculate statistics
        let winCount = 0;
        let totalProfit = 0;
        let bestTrade = 0;
        let totalRisk = 0;
        let totalReward = 0;
        
        trades.forEach(trade => {
            if (trade.result === 'WIN') {
                winCount++;
                totalProfit += trade.reward;
                bestTrade = Math.max(bestTrade, trade.reward);
            } else if (trade.result === 'LOSS') {
                totalProfit -= trade.risk;
                bestTrade = Math.max(bestTrade, 0);
            }
            
            totalRisk += trade.risk;
            totalReward += trade.reward;
        });
        
        const winRate = ((winCount / trades.length) * 100).toFixed(1);
        const avgRR = totalRisk > 0 ? (totalReward / totalRisk).toFixed(2) : 0;
        
        // Update UI
        document.getElementById('winRate').textContent = `${winRate}%`;
        document.getElementById('totalProfit').textContent = `$${totalProfit.toFixed(2)}`;
        document.getElementById('bestTrade').textContent = `$${bestTrade.toFixed(2)}`;
        document.getElementById('avgRR').textContent = `1:${avgRR}`;
        
        // Color code total profit
        const totalProfitElement = document.getElementById('totalProfit');
        if (totalProfit > 0) {
            totalProfitElement.style.color = 'var(--accent-green)';
        } else if (totalProfit < 0) {
            totalProfitElement.style.color = 'var(--accent-red)';
        } else {
            totalProfitElement.style.color = 'var(--text-primary)';
        }
    }
}