// strategy-simulator.js - Interactive Strategy Simulator

document.addEventListener('DOMContentLoaded', function() {
    initStrategySimulator();
});

function initStrategySimulator() {
    const simulatorChart = document.getElementById('simulatorChart');
    const buyBtn = document.getElementById('buyBtn');
    const sellBtn = document.getElementById('sellBtn');
    const resetBtn = document.getElementById('resetSimulator');
    const nextCandleBtn = document.getElementById('nextCandle');
    const riskAmountInput = document.getElementById('riskAmount');
    const rrRatioSelect = document.getElementById('rrRatio');
    
    if (!simulatorChart) return;
    
    // Simulator state
    let simulatorState = {
        currentCandle: 0,
        candles: generateRandomCandles(20),
        ema20: 50000,
        ema50: 49800,
        rsi: 62.4,
        price: 50250,
        vwap: 50100,
        position: null, // 'buy' or 'sell'
        entryPrice: 0,
        result: null
    };
    
    // Initialize simulator
    renderSimulatorChart();
    updateSimulatorIndicators();
    
    // Event listeners
    if (buyBtn) {
        buyBtn.addEventListener('click', function() {
            executeTrade('buy');
        });
    }
    
    if (sellBtn) {
        sellBtn.addEventListener('click', function() {
            executeTrade('sell');
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetSimulator);
    }
    
    if (nextCandleBtn) {
        nextCandleBtn.addEventListener('click', addNextCandle);
    }
    
    // Generate random candles for simulation
    function generateRandomCandles(count) {
        const candles = [];
        let price = 50000;
        
        for (let i = 0; i < count; i++) {
            const change = (Math.random() - 0.5) * 200;
            const open = price;
            const close = price + change;
            const high = Math.max(open, close) + Math.random() * 50;
            const low = Math.min(open, close) - Math.random() * 50;
            
            candles.push({
                open,
                close,
                high,
                low,
                isBullish: close > open
            });
            
            price = close;
        }
        
        return candles;
    }
    
    // Render chart
    function renderSimulatorChart() {
        simulatorChart.innerHTML = '';
        
        // Create SVG
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        svg.setAttribute("viewBox", "0 0 800 250");
        
        // Background
        const bgRect = document.createElementNS(svgNS, "rect");
        bgRect.setAttribute("width", "800");
        bgRect.setAttribute("height", "250");
        bgRect.setAttribute("fill", "#0c1021");
        svg.appendChild(bgRect);
        
        // Grid
        for (let i = 0; i <= 10; i++) {
            const line = document.createElementNS(svgNS, "line");
            line.setAttribute("x1", i * 80);
            line.setAttribute("y1", "0");
            line.setAttribute("x2", i * 80);
            line.setAttribute("y2", "250");
            line.setAttribute("stroke", "#1a1f30");
            line.setAttribute("stroke-width", "1");
            svg.appendChild(line);
        }
        
        // Calculate price range for scaling
        let minPrice = Infinity;
        let maxPrice = -Infinity;
        
        simulatorState.candles.forEach(candle => {
            minPrice = Math.min(minPrice, candle.low);
            maxPrice = Math.max(maxPrice, candle.high);
        });
        
        const priceRange = maxPrice - minPrice;
        const padding = priceRange * 0.1;
        minPrice -= padding;
        maxPrice += padding;
        
        // Scale function
        function scalePrice(price) {
            return 250 - ((price - minPrice) / (maxPrice - minPrice)) * 250;
        }
        
        // Draw EMA lines (simplified)
        const ema20Y = scalePrice(simulatorState.ema20);
        const ema50Y = scalePrice(simulatorState.ema50);
        const vwapY = scalePrice(simulatorState.vwap);
        
        // EMA 20 line
        const ema20Line = document.createElementNS(svgNS, "line");
        ema20Line.setAttribute("x1", "0");
        ema20Line.setAttribute("y1", ema20Y);
        ema20Line.setAttribute("x2", "800");
        ema20Line.setAttribute("y2", ema20Y);
        ema20Line.setAttribute("stroke", "#00c853");
        ema20Line.setAttribute("stroke-width", "2");
        svg.appendChild(ema20Line);
        
        // EMA 50 line
        const ema50Line = document.createElementNS(svgNS, "line");
        ema50Line.setAttribute("x1", "0");
        ema50Line.setAttribute("y1", ema50Y);
        ema50Line.setAttribute("x2", "800");
        ema50Line.setAttribute("y2", ema50Y);
        ema50Line.setAttribute("stroke", "#ff3d00");
        ema50Line.setAttribute("stroke-width", "2");
        svg.appendChild(ema50Line);
        
        // VWAP line
        const vwapLine = document.createElementNS(svgNS, "line");
        vwapLine.setAttribute("x1", "0");
        vwapLine.setAttribute("y1", vwapY);
        vwapLine.setAttribute("x2", "800");
        vwapLine.setAttribute("y2", vwapY);
        vwapLine.setAttribute("stroke", "#2979ff");
        vwapLine.setAttribute("stroke-width", "2");
        vwapLine.setAttribute("stroke-dasharray", "5,5");
        svg.appendChild(vwapLine);
        
        // Draw candlesticks
        const candleWidth = 30;
        const spacing = 10;
        const totalWidth = simulatorState.candles.length * (candleWidth + spacing);
        const startX = (800 - totalWidth) / 2;
        
        simulatorState.candles.forEach((candle, index) => {
            const x = startX + index * (candleWidth + spacing) + candleWidth / 2;
            const openY = scalePrice(candle.open);
            const closeY = scalePrice(candle.close);
            const highY = scalePrice(candle.high);
            const lowY = scalePrice(candle.low);
            const color = candle.isBullish ? "#00c853" : "#ff3d00";
            
            // Wick
            const wick = document.createElementNS(svgNS, "line");
            wick.setAttribute("x1", x);
            wick.setAttribute("y1", highY);
            wick.setAttribute("x2", x);
            wick.setAttribute("y2", lowY);
            wick.setAttribute("stroke", color);
            wick.setAttribute("stroke-width", "1");
            svg.appendChild(wick);
            
            // Body
            const body = document.createElementNS(svgNS, "rect");
            body.setAttribute("x", x - candleWidth / 2);
            body.setAttribute("y", Math.min(openY, closeY));
            body.setAttribute("width", candleWidth);
            body.setAttribute("height", Math.abs(closeY - openY));
            body.setAttribute("fill", color);
            svg.appendChild(body);
            
            // Highlight current candle
            if (index === simulatorState.currentCandle) {
                const highlight = document.createElementNS(svgNS, "rect");
                highlight.setAttribute("x", x - candleWidth / 2 - 2);
                highlight.setAttribute("y", Math.min(openY, closeY) - 2);
                highlight.setAttribute("width", candleWidth + 4);
                highlight.setAttribute("height", Math.abs(closeY - openY) + 4);
                highlight.setAttribute("fill", "none");
                highlight.setAttribute("stroke", "#ffd700");
                highlight.setAttribute("stroke-width", "2");
                svg.appendChild(highlight);
            }
        });
        
        // Draw entry and exit markers if position exists
        if (simulatorState.position) {
            const entryX = startX + simulatorState.currentCandle * (candleWidth + spacing) + candleWidth / 2;
            const entryY = scalePrice(simulatorState.entryPrice);
            
            // Entry marker
            const entryMarker = document.createElementNS(svgNS, "circle");
            entryMarker.setAttribute("cx", entryX);
            entryMarker.setAttribute("cy", entryY);
            entryMarker.setAttribute("r", "6");
            entryMarker.setAttribute("fill", simulatorState.position === 'buy' ? "#00c853" : "#ff3d00");
            entryMarker.setAttribute("stroke", "#ffffff");
            entryMarker.setAttribute("stroke-width", "2");
            svg.appendChild(entryMarker);
            
            // Entry label
            const entryLabel = document.createElementNS(svgNS, "text");
            entryLabel.setAttribute("x", entryX);
            entryLabel.setAttribute("y", entryY - 10);
            entryLabel.setAttribute("text-anchor", "middle");
            entryLabel.setAttribute("fill", "#ffffff");
            entryLabel.setAttribute("font-size", "12");
            entryLabel.setAttribute("font-weight", "bold");
            entryLabel.textContent = "ENTRY";
            svg.appendChild(entryLabel);
        }
        
        simulatorChart.appendChild(svg);
    }
    
    // Update indicators display
    function updateSimulatorIndicators() {
        const simEma = document.getElementById('simEma');
        const simRsi = document.getElementById('simRsi');
        const simVwap = document.getElementById('simVwap');
        
        if (simEma) {
            const emaStatus = simulatorState.ema20 > simulatorState.ema50 ? 'Bullish (20 > 50)' : 'Bearish (20 < 50)';
            simEma.textContent = emaStatus;
            simEma.style.color = simulatorState.ema20 > simulatorState.ema50 ? 'var(--accent-green)' : 'var(--accent-red)';
        }
        
        if (simRsi) {
            simRsi.textContent = simulatorState.rsi.toFixed(1);
            if (simulatorState.rsi > 70) {
                simRsi.style.color = 'var(--accent-red)';
            } else if (simulatorState.rsi < 30) {
                simRsi.style.color = 'var(--accent-green)';
            } else if (simulatorState.rsi > 50) {
                simRsi.style.color = 'var(--accent-green)';
            } else {
                simRsi.style.color = 'var(--accent-red)';
            }
        }
        
        if (simVwap) {
            const vwapStatus = simulatorState.price > simulatorState.vwap ? 'Above' : 'Below';
            simVwap.textContent = vwapStatus;
            simVwap.style.color = simulatorState.price > simulatorState.vwap ? 'var(--accent-green)' : 'var(--accent-red)';
        }
    }
    
    // Execute trade
    function executeTrade(type) {
        if (simulatorState.position) {
            alert('You already have an open position. Reset the simulator to trade again.');
            return;
        }
        
        simulatorState.position = type;
        simulatorState.entryPrice = simulatorState.price;
        
        // Calculate trade outcome after 3 candles
        setTimeout(() => {
            calculateTradeOutcome();
        }, 500);
        
        renderSimulatorChart();
    }
    
    // Calculate trade outcome
    function calculateTradeOutcome() {
        if (!simulatorState.position) return;
        
        const riskAmount = parseFloat(riskAmountInput.value) || 50;
        const rrRatio = rrRatioSelect.value;
        const riskReward = parseFloat(rrRatio.split(':')[1]) || 2;
        
        // Determine if trade wins based on strategy rules
        let isWin = false;
        const randomFactor = Math.random();
        
        // Higher probability if strategy conditions are met
        const conditionsMet = 
            (simulatorState.position === 'buy' && simulatorState.ema20 > simulatorState.ema50 && simulatorState.rsi > 50 && simulatorState.price > simulatorState.vwap) ||
            (simulatorState.position === 'sell' && simulatorState.ema20 < simulatorState.ema50 && simulatorState.rsi < 50 && simulatorState.price < simulatorState.vwap);
        
        if (conditionsMet) {
            // 75% win rate if conditions are met
            isWin = randomFactor < 0.75;
        } else {
            // 40% win rate if conditions are not met
            isWin = randomFactor < 0.4;
        }
        
        const profitLoss = isWin ? riskAmount * riskReward : -riskAmount;
        
        // Display result
        const simulatorResult = document.getElementById('simulatorResult');
        if (simulatorResult) {
            simulatorResult.innerHTML = '';
            
            const resultDiv = document.createElement('div');
            resultDiv.className = 'trade-result-display';
            
            const resultIcon = document.createElement('div');
            resultIcon.className = 'result-icon';
            resultIcon.innerHTML = isWin ? 
                '<i class="fas fa-trophy" style="color: var(--accent-green); font-size: 3rem;"></i>' :
                '<i class="fas fa-times-circle" style="color: var(--accent-red); font-size: 3rem;"></i>';
            
            const resultText = document.createElement('div');
            resultText.className = 'result-text';
            
            const resultTitle = document.createElement('h4');
            resultTitle.textContent = isWin ? 'TRADE WON!' : 'TRADE LOST';
            resultTitle.style.color = isWin ? 'var(--accent-green)' : 'var(--accent-red)';
            resultTitle.style.marginBottom = '0.5rem';
            
            const resultDesc = document.createElement('p');
            resultDesc.textContent = isWin ? 
                `Great job! You followed the strategy and made a profit of $${profitLoss.toFixed(2)}.` :
                `The trade went against you. You lost $${Math.abs(profitLoss).toFixed(2)}. Remember to always use stop loss.`;
            
            const strategyNote = document.createElement('p');
            strategyNote.style.marginTop = '1rem';
            strategyNote.style.fontSize = '0.875rem';
            strategyNote.style.color = 'var(--text-secondary)';
            strategyNote.innerHTML = conditionsMet ? 
                '<strong>Strategy Analysis:</strong> All conditions were met. This was a high-probability setup.' :
                '<strong>Strategy Analysis:</strong> Not all conditions were met. This was a lower-probability setup.';
            
            resultText.appendChild(resultTitle);
            resultText.appendChild(resultDesc);
            resultText.appendChild(strategyNote);
            
            resultDiv.appendChild(resultIcon);
            resultDiv.appendChild(resultText);
            simulatorResult.appendChild(resultDiv);
            
            // Add to trading journal automatically
            addToJournalFromSimulator(isWin, profitLoss, conditionsMet);
        }
        
        simulatorState.result = { isWin, profitLoss };
    }
    
    // Add to journal from simulator
    function addToJournalFromSimulator(isWin, profitLoss, conditionsMet) {
        // This would integrate with the trading journal
        console.log('Simulator trade result:', { isWin, profitLoss, conditionsMet });
        
        // In a full implementation, this would call the journal's save function
        // saveTradeToJournal({
        //     date: new Date().toISOString().split('T')[0],
        //     asset: 'BTC',
        //     type: simulatorState.position.toUpperCase(),
        //     result: isWin ? 'WIN' : 'LOSS',
        //     notes: conditionsMet ? 'All strategy conditions met' : 'Some conditions not met',
        //     risk: parseFloat(riskAmountInput.value) || 50,
        //     reward: Math.abs(profitLoss)
        // });
    }
    
    // Add next candle
    function addNextCandle() {
        if (simulatorState.currentCandle < simulatorState.candles.length - 1) {
            simulatorState.currentCandle++;
            
            // Update prices and indicators randomly
            const candle = simulatorState.candles[simulatorState.currentCandle];
            simulatorState.price = candle.close;
            
            // Update EMAs (simplified)
            if (simulatorState.price > simulatorState.ema20) {
                simulatorState.ema20 += (simulatorState.price - simulatorState.ema20) * 0.1;
            } else {
                simulatorState.ema20 -= (simulatorState.ema20 - simulatorState.price) * 0.1;
            }
            
            if (simulatorState.price > simulatorState.ema50) {
                simulatorState.ema50 += (simulatorState.price - simulatorState.ema50) * 0.05;
            } else {
                simulatorState.ema50 -= (simulatorState.ema50 - simulatorState.price) * 0.05;
            }
            
            // Update VWAP (simplified)
            simulatorState.vwap = (simulatorState.ema20 + simulatorState.ema50) / 2;
            
            // Update RSI (simplified)
            const change = simulatorState.price - simulatorState.candles[simulatorState.currentCandle - 1].close;
            if (change > 0) {
                simulatorState.rsi = Math.min(100, simulatorState.rsi + Math.random() * 5);
            } else {
                simulatorState.rsi = Math.max(0, simulatorState.rsi - Math.random() * 5);
            }
            
            renderSimulatorChart();
            updateSimulatorIndicators();
        } else {
            alert('No more candles available. Reset the simulator to start over.');
        }
    }
    
    // Reset simulator
    function resetSimulator() {
        simulatorState = {
            currentCandle: 0,
            candles: generateRandomCandles(20),
            ema20: 50000,
            ema50: 49800,
            rsi: 62.4,
            price: 50250,
            vwap: 50100,
            position: null,
            entryPrice: 0,
            result: null
        };
        
        // Clear result display
        const simulatorResult = document.getElementById('simulatorResult');
        if (simulatorResult) {
            simulatorResult.innerHTML = `
                <div class="result-placeholder">
                    <i class="fas fa-info-circle"></i>
                    <p>Click BUY or SELL to see trade outcome based on strategy rules</p>
                </div>
            `;
        }
        
        renderSimulatorChart();
        updateSimulatorIndicators();
    }
}