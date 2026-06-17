document.addEventListener('DOMContentLoaded', () => {
    // --- ESTADOS DA APLICAÇÃO ---
    let currentNiche = 'ecommerce';
    let currentBranding = {
        agencyName: 'Sua Agência',
        consultantName: 'Consultor de Tráfego',
        logoUrl: ''
    };
    
    // Configurações Padrão de Mercado por Nicho
    const nicheConfigs = {
        ecommerce: {
            name: "E-commerce (Venda Direta)",
            fields: [
                { id: 'budget', name: 'Orçamento Mensal', type: 'currency', default: 10000, min: 1000, max: 100000, step: 1000, prefix: 'R$', helper: 'Investimento total em anúncios.' },
                { id: 'cpc', name: 'CPC Médio', type: 'decimal', default: 1.20, min: 0.10, max: 10.00, step: 0.05, prefix: 'R$', helper: 'Custo médio por clique.' },
                { id: 'ctr', name: 'CTR Esperado', type: 'percent', default: 1.80, min: 0.10, max: 10.00, step: 0.05, suffix: '%', helper: 'Taxa de clique nos anúncios (Visualizações para Cliques).' },
                { id: 'conv_rate', name: 'Conversão de Vendas', type: 'percent', default: 1.50, min: 0.10, max: 15.00, step: 0.05, suffix: '%', helper: 'Cliques que viram compras no site.' },
                { id: 'ticket', name: 'Ticket Médio', type: 'currency', default: 180, min: 10, max: 2000, step: 5, prefix: 'R$', helper: 'Valor médio gasto por cliente.' },
                { id: 'margin', name: 'Margem do Produto', type: 'percent', default: 50, min: 5, max: 100, step: 1, suffix: '%', helper: 'Margem de lucro bruto sobre o produto.' }
            ]
        },
        infoproduct: {
            name: "Infoproduto (Geração de Leads + Venda)",
            fields: [
                { id: 'budget', name: 'Orçamento Mensal', type: 'currency', default: 15000, min: 1000, max: 150000, step: 1000, prefix: 'R$', helper: 'Investimento total em anúncios.' },
                { id: 'cpc', name: 'CPC Médio', type: 'decimal', default: 1.00, min: 0.10, max: 10.00, step: 0.05, prefix: 'R$', helper: 'Custo médio por clique.' },
                { id: 'conv_page', name: 'Conversão Captura (Lead)', type: 'percent', default: 20, min: 5, max: 80, step: 1, suffix: '%', helper: 'Cliques que viram Leads (cadastro na página).' },
                { id: 'conv_sales', name: 'Conversão de Venda', type: 'percent', default: 2.0, min: 0.1, max: 10.0, step: 0.1, suffix: '%', helper: 'Leads que compram o infoproduto.' },
                { id: 'ticket', name: 'Ticket Médio', type: 'currency', default: 497, min: 47, max: 5000, step: 10, prefix: 'R$', helper: 'Preço final do infoproduto.' },
                { id: 'refund_infra', name: 'Reembolso + Infraestrutura', type: 'percent', default: 10, min: 0, max: 30, step: 1, suffix: '%', helper: 'Taxa de reembolso combinada com custos de gateway.' }
            ]
        },
        localbiz: {
            name: "Negócio Local (WhatsApp)",
            fields: [
                { id: 'budget', name: 'Orçamento Mensal', type: 'currency', default: 3000, min: 500, max: 30000, step: 250, prefix: 'R$', helper: 'Investimento total em anúncios.' },
                { id: 'cpc', name: 'CPC Médio', type: 'decimal', default: 0.70, min: 0.10, max: 5.00, step: 0.05, prefix: 'R$', helper: 'Custo médio por clique.' },
                { id: 'conv_chat', name: 'Clique para WhatsApp', type: 'percent', default: 35, min: 5, max: 80, step: 1, suffix: '%', helper: 'Cliques que iniciam conversa no WhatsApp.' },
                { id: 'conv_sales', name: 'WhatsApp para Venda', type: 'percent', default: 15, min: 1, max: 50, step: 1, suffix: '%', helper: 'Conversas que convertem em clientes.' },
                { id: 'ticket', name: 'Ticket Médio (ou LTV)', type: 'currency', default: 350, min: 10, max: 5000, step: 10, prefix: 'R$', helper: 'Valor que o cliente gasta (ou Lifetime Value).' }
            ]
        },
        clinic: {
            name: "Clínica (Agendamento & Procedimento)",
            fields: [
                { id: 'budget', name: 'Orçamento Mensal', type: 'currency', default: 6000, min: 500, max: 50000, step: 500, prefix: 'R$', helper: 'Investimento total em anúncios.' },
                { id: 'cpc', name: 'CPC Médio', type: 'decimal', default: 1.40, min: 0.10, max: 10.00, step: 0.05, prefix: 'R$', helper: 'Custo médio por clique.' },
                { id: 'conv_chat', name: 'Clique para Contato', type: 'percent', default: 30, min: 5, max: 80, step: 1, suffix: '%', helper: 'Cliques que iniciam conversa no WhatsApp.' },
                { id: 'conv_schedule', name: 'Contato para Agendado', type: 'percent', default: 40, min: 5, max: 80, step: 1, suffix: '%', helper: 'Contatos WhatsApp que agendam consulta.' },
                { id: 'conv_procedure', name: 'Agendado para Fechado', type: 'percent', default: 50, min: 5, max: 90, step: 1, suffix: '%', helper: 'Consultas que fecham tratamento/procedimento.' },
                { id: 'ticket', name: 'Ticket Médio Procedimento', type: 'currency', default: 3500, min: 100, max: 20000, step: 100, prefix: 'R$', helper: 'Custo médio do procedimento de alto ticket.' }
            ]
        }
    };

    // Objeto para guardar os valores correntes da simulação ativa
    let activeValues = {};

    // --- SELETORES DOM ---
    const nicheTabsContainer = document.getElementById('niche-tabs');
    const slidersContainer = document.getElementById('sliders-container');
    const btnResetSimulation = document.getElementById('btn-reset-simulation');
    
    // KPIs
    const kpiRoasVal = document.getElementById('kpi-roas-val');
    const kpiRoiVal = document.getElementById('kpi-roi-val');
    const kpiRevenueVal = document.getElementById('kpi-revenue-val');
    const kpiProfitVal = document.getElementById('kpi-profit-val');
    const roasSemaphore = document.getElementById('roas-semaphore');
    const roiSemaphore = document.getElementById('roi-semaphore');
    const roasStatusLbl = document.getElementById('roas-status-lbl');
    const roiStatusLbl = document.getElementById('roi-status-lbl');
    
    // Elementos adicionais
    const funnelGraphic = document.getElementById('funnel-graphic');
    const scaleTableBody = document.getElementById('scale-table-body');
    const scaleThMiddle = document.getElementById('scale-th-middle');
    const aiDiagnosticText = document.getElementById('ai-diagnostic-text');
    
    // Branding
    const btnToggleSettings = document.getElementById('btn-toggle-settings');
    const agencySettingsPanel = document.getElementById('agency-settings-panel');
    const btnSaveBranding = document.getElementById('btn-save-branding');
    const cfgAgencyName = document.getElementById('cfg-agency-name');
    const cfgConsultantName = document.getElementById('cfg-consultant-name');
    const cfgLogoUrl = document.getElementById('cfg-logo-url');
    
    const displayLogo = document.getElementById('display-logo');
    const lblAgencyName = document.getElementById('lbl-agency-name');
    const lblConsultantName = document.getElementById('lbl-consultant-name');
    const printNicheName = document.getElementById('print-niche-name');
    const printDate = document.getElementById('print-date');
    const btnExportPdf = document.getElementById('btn-export-pdf');

    // Seletores Mobile
    const mobileTabBtns = document.querySelectorAll('.mobile-tab-btn');
    const mobileStickyFooter = document.getElementById('mobile-sticky-footer');
    const btnMobileGoReport = document.getElementById('btn-mobile-go-report');
    const simulatorWorkspace = document.getElementById('simulator-workspace');
    const mobileSummaryRoas = document.getElementById('mobile-summary-roas');
    const mobileSummaryProfit = document.getElementById('mobile-summary-profit');

    // --- INICIALIZAÇÃO ---
    function init() {
        loadBrandingFromStorage();
        loadNiche(currentNiche);
        
        // Inicializa visualização mobile padrão (inputs)
        if (simulatorWorkspace) {
            simulatorWorkspace.classList.add('show-inputs');
        }

        // Listeners de alternância de abas mobile
        mobileTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                mobileTabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const view = btn.getAttribute('data-view');
                
                if (view === 'inputs') {
                    simulatorWorkspace.className = 'simulator-workspace show-inputs';
                    mobileStickyFooter.classList.remove('hidden');
                } else {
                    simulatorWorkspace.className = 'simulator-workspace show-results';
                    mobileStickyFooter.classList.add('hidden');
                }
            });
        });

        // Botão "Ver Relatório" no rodapé flutuante mobile
        if (btnMobileGoReport) {
            btnMobileGoReport.addEventListener('click', () => {
                const reportTabBtn = document.querySelector('.mobile-tab-btn[data-view="results"]');
                if (reportTabBtn) reportTabBtn.click();
            });
        }

        // Listeners de Abas de Nicho
        nicheTabsContainer.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                nicheTabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentNiche = btn.getAttribute('data-niche');
                loadNiche(currentNiche);
                
                // Força visualização voltar para inputs no mobile ao trocar de nicho
                const inputsTabBtn = document.querySelector('.mobile-tab-btn[data-view="inputs"]');
                if (inputsTabBtn && window.innerWidth <= 1024) {
                    inputsTabBtn.click();
                }
            });
        });

        // Configuração de Marca (Branding Panel Toggle)
        btnToggleSettings.addEventListener('click', () => {
            agencySettingsPanel.classList.toggle('hidden');
        });

        btnSaveBranding.addEventListener('click', saveBrandingToStorage);

        // Resetar Valores
        btnResetSimulation.addEventListener('click', () => {
            if (confirm("Deseja realmente redefinir todos os sliders para os padrões desse nicho?")) {
                loadNiche(currentNiche);
                showToast("Valores redefinidos para os padrões.");
            }
        });

        // Exportação para PDF
        btnExportPdf.addEventListener('click', () => {
            window.print();
        });

        // Configura data atual no cabeçalho de impressão
        const today = new Date();
        printDate.textContent = today.toLocaleDateString('pt-BR');
    }

    // --- GERENCIAMENTO DE BRANDING (MARCA) ---
    function loadBrandingFromStorage() {
        const saved = localStorage.getItem('roiaut_branding');
        if (saved) {
            currentBranding = JSON.parse(saved);
        }
        
        // Aplica nos inputs do painel
        cfgAgencyName.value = currentBranding.agencyName || 'Sua Agência';
        cfgConsultantName.value = currentBranding.consultantName || 'Consultor de Tráfego';
        cfgLogoUrl.value = currentBranding.logoUrl || '';

        // Atualiza na tela
        updateBrandingDOM();
    }

    function saveBrandingToStorage() {
        currentBranding.agencyName = cfgAgencyName.value.trim() || 'Sua Agência';
        currentBranding.consultantName = cfgConsultantName.value.trim() || 'Consultor de Tráfego';
        currentBranding.logoUrl = cfgLogoUrl.value.trim();

        localStorage.setItem('roiaut_branding', JSON.stringify(currentBranding));
        updateBrandingDOM();
        agencySettingsPanel.classList.add('hidden');
        showToast("Configurações de marca salvas!");
    }

    function updateBrandingDOM() {
        lblAgencyName.textContent = currentBranding.agencyName;
        lblConsultantName.textContent = currentBranding.consultantName;

        if (currentBranding.logoUrl) {
            displayLogo.src = currentBranding.logoUrl;
            displayLogo.className = 'logo-placeholder-visible';
            displayLogo.style.display = 'block';
        } else {
            displayLogo.style.display = 'none';
        }
    }

    // --- CARREGAMENTO DO NICHO E RENDER DE CONTROLES ---
    function loadNiche(nicheKey) {
        const config = nicheConfigs[nicheKey];
        if (!config) return;

        printNicheName.textContent = config.name;

        // Limpa estado ativo
        activeValues = {};
        slidersContainer.innerHTML = '';

        // Cria os inputs dinamicamente
        config.fields.forEach(field => {
            activeValues[field.id] = field.default;
            
            const controlGroup = document.createElement('div');
            controlGroup.className = 'control-group';

            // Linha com Label e Input Numérico
            const labelRow = document.createElement('div');
            labelRow.className = 'control-label-row';

            const label = document.createElement('label');
            label.className = 'control-label';
            label.textContent = field.name;
            labelRow.appendChild(label);

            const numInput = document.createElement('input');
            numInput.type = 'number';
            numInput.className = 'control-num-input';
            numInput.value = field.default;
            numInput.step = field.step;
            numInput.min = field.min;
            numInput.max = field.max;
            labelRow.appendChild(numInput);
            
            controlGroup.appendChild(labelRow);

            // Slider e Limites
            const sliderWrapper = document.createElement('div');
            sliderWrapper.className = 'slider-wrapper';

            const minBound = document.createElement('span');
            minBound.className = 'slider-bounds min-bound';
            minBound.textContent = formatBoundsText(field.min, field.type);
            sliderWrapper.appendChild(minBound);

            const slider = document.createElement('input');
            slider.type = 'range';
            slider.className = 'custom-range-slider';
            slider.min = field.min;
            slider.max = field.max;
            slider.step = field.step;
            slider.value = field.default;
            sliderWrapper.appendChild(slider);

            const maxBound = document.createElement('span');
            maxBound.className = 'slider-bounds max-bound';
            maxBound.textContent = formatBoundsText(field.max, field.type);
            sliderWrapper.appendChild(maxBound);

            controlGroup.appendChild(sliderWrapper);

            // Descrição (Helper)
            const helper = document.createElement('div');
            helper.className = 'control-helper';
            helper.textContent = field.helper;
            controlGroup.appendChild(helper);

            // Sincronização Slider <-> Input Numérico
            slider.addEventListener('input', () => {
                numInput.value = slider.value;
                activeValues[field.id] = parseFloat(slider.value);
                calculateAll();
            });

            numInput.addEventListener('input', () => {
                let val = parseFloat(numInput.value);
                if (isNaN(val)) return;
                
                slider.value = val;
                activeValues[field.id] = val;
                calculateAll();
            });

            numInput.addEventListener('change', () => {
                let val = parseFloat(numInput.value);
                if (isNaN(val)) {
                    val = field.default;
                }
                
                if (val < field.min) val = field.min;
                if (val > field.max) val = field.max;

                numInput.value = val;
                slider.value = val;
                activeValues[field.id] = val;
                calculateAll();
            });

            slidersContainer.appendChild(controlGroup);
        });

        // Altera cabeçalho de tabela de escala dependendo do tipo do meio
        if (nicheKey === 'ecommerce') {
            scaleThMiddle.textContent = 'Cliques'; // E-commerce não tem "Lead" intermediário nas opções do slider
        } else if (nicheKey === 'localbiz' || nicheKey === 'clinic') {
            scaleThMiddle.textContent = 'Contatos';
        } else {
            scaleThMiddle.textContent = 'Leads';
        }

        // Primeiro cálculo
        calculateAll();
    }

    // --- FORMATAÇÃO DE SUPORTE ---
    function formatBoundsText(val, type) {
        if (type === 'currency') {
            if (val >= 1000) return `R$ ${val / 1000}k`;
            return `R$ ${val}`;
        }
        if (type === 'percent') {
            return `${val}%`;
        }
        return val;
    }

    function formatCurrency(val) {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
    }

    function formatNumber(val, decimals = 0) {
        return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: decimals, minimumFractionDigits: decimals }).format(val);
    }

    // --- MOTOR DE CÁLCULO PRINCIPAL ---
    function calculateAll() {
        const results = computeMetrics(currentNiche, activeValues);
        updateKPIs(results);
        renderFunnel(currentNiche, results);
        renderScaleSimulation(currentNiche, activeValues, results);
        renderAIDiagnostic(currentNiche, activeValues, results);
    }

    // Função encapsulada de computação pura de métricas
    function computeMetrics(niche, vals) {
        const budget = vals.budget;
        const cpc = vals.cpc;
        const clicks = cpc > 0 ? budget / cpc : 0;
        
        let intermediate = 0; // Leads ou Contatos
        let intermediate2 = 0; // Agendamentos (apenas para clínica)
        let sales = 0;
        let revenue = 0;
        let profit = 0;
        
        if (niche === 'ecommerce') {
            const conv = vals.conv_rate / 100;
            sales = clicks * conv;
            revenue = sales * vals.ticket;
            
            const productCost = revenue * (1 - vals.margin / 100);
            profit = revenue - productCost - budget;
            intermediate = clicks; // Para o e-commerce, o funil vai direto de Cliques para Vendas
        }
        else if (niche === 'infoproduct') {
            const convPage = vals.conv_page / 100;
            const convSales = vals.conv_sales / 100;
            
            intermediate = clicks * convPage;
            sales = intermediate * convSales;
            revenue = sales * vals.ticket;
            
            const refundInfraCost = revenue * (vals.refund_infra / 100);
            profit = revenue - refundInfraCost - budget;
        }
        else if (niche === 'localbiz') {
            const convChat = vals.conv_chat / 100;
            const convSales = vals.conv_sales / 100;
            
            intermediate = clicks * convChat;
            sales = intermediate * convSales;
            revenue = sales * vals.ticket;
            
            profit = revenue - budget; // Negócio local assume margem de ticket bruta na consultoria
        }
        else if (niche === 'clinic') {
            const convChat = vals.conv_chat / 100;
            const convSchedule = vals.conv_schedule / 100;
            const convProcedure = vals.conv_procedure / 100;
            
            intermediate = clicks * convChat;
            intermediate2 = intermediate * convSchedule;
            sales = intermediate2 * convProcedure;
            revenue = sales * vals.ticket;
            
            profit = revenue - budget;
        }

        const roas = budget > 0 ? revenue / budget : 0;
        const roi = budget > 0 ? (profit / budget) * 100 : 0;

        return {
            budget,
            cpc,
            clicks,
            intermediate,
            intermediate2,
            sales,
            revenue,
            profit,
            roas,
            roi
        };
    }

    // --- ATUALIZAÇÃO DE KPIs ---
    function updateKPIs(res) {
        kpiRoasVal.textContent = res.roas.toFixed(2);
        kpiRevenueVal.textContent = formatCurrency(res.revenue);
        kpiProfitVal.textContent = formatCurrency(res.profit);
        kpiRoiVal.textContent = `${res.roi.toFixed(0)}%`;

        // Semáforo de ROAS
        roasSemaphore.className = 'semaphore-indicator';
        if (res.roas < 1.5) {
            roasSemaphore.classList.add('red');
            roasStatusLbl.textContent = 'Inviável';
            roasStatusLbl.style.color = 'var(--danger)';
        } else if (res.roas >= 1.5 && res.roas < 3.0) {
            roasSemaphore.classList.add('yellow');
            roasStatusLbl.textContent = 'Atenção / Sobrevivência';
            roasStatusLbl.style.color = 'var(--warning)';
        } else {
            roasSemaphore.classList.add('green');
            roasStatusLbl.textContent = 'Escalável / Lucrativo';
            roasStatusLbl.style.color = 'var(--emerald)';
        }

        // Semáforo de ROI
        roiSemaphore.className = 'semaphore-indicator';
        if (res.roi < 0) {
            roiSemaphore.classList.add('red');
            roiStatusLbl.textContent = 'Prejuízo';
            roiStatusLbl.style.color = 'var(--danger)';
        } else if (res.roi >= 0 && res.roi < 100) {
            roiSemaphore.classList.add('yellow');
            roiStatusLbl.textContent = 'Sobrevivência / Viável';
            roiStatusLbl.style.color = 'var(--warning)';
        } else {
            roiSemaphore.classList.add('green');
            roiStatusLbl.textContent = 'Excelente Retorno';
            roiStatusLbl.style.color = 'var(--emerald)';
        }

        // Atualiza resumo no rodapé mobile
        if (mobileSummaryRoas) mobileSummaryRoas.textContent = res.roas.toFixed(2);
        if (mobileSummaryProfit) mobileSummaryProfit.textContent = formatCurrency(res.profit);
    }

    // --- COMPUTAÇÃO DO FUNIL COMERCIAL VISUAL ---
    function renderFunnel(niche, res) {
        funnelGraphic.innerHTML = '';
        
        const stages = [];
        
        stages.push({
            name: "Etapa 1: Cliques / Tráfego",
            count: res.clicks,
            meta: `Custo por Clique: ${formatCurrency(res.cpc)}`,
            conversion: null,
            cssClass: 'stage-1'
        });

        if (niche === 'ecommerce') {
            stages.push({
                name: "Etapa 2: Vendas Efetuadas",
                count: res.sales,
                meta: `Custo por Aquisição (CPA): ${formatCurrency(res.budget / (res.sales || 1))}`,
                conversion: `${activeValues.conv_rate.toFixed(1)}% Conv.`,
                cssClass: 'stage-3'
            });
        }
        else if (niche === 'infoproduct') {
            stages.push({
                name: "Etapa 2: Leads Capturados",
                count: res.intermediate,
                meta: `Custo por Lead (CPL): ${formatCurrency(res.budget / (res.intermediate || 1))}`,
                conversion: `${activeValues.conv_page.toFixed(0)}% Captura`,
                cssClass: 'stage-2'
            });
            stages.push({
                name: "Etapa 3: Vendas Efetuadas",
                count: res.sales,
                meta: `Custo por Venda (CPA): ${formatCurrency(res.budget / (res.sales || 1))}`,
                conversion: `${activeValues.conv_sales.toFixed(1)}% Venda`,
                cssClass: 'stage-3'
            });
        }
        else if (niche === 'localbiz') {
            stages.push({
                name: "Etapa 2: Contatos WhatsApp",
                count: res.intermediate,
                meta: `Custo por Contato (CPL): ${formatCurrency(res.budget / (res.intermediate || 1))}`,
                conversion: `${activeValues.conv_chat.toFixed(0)}% Contato`,
                cssClass: 'stage-2'
            });
            stages.push({
                name: "Etapa 3: Clientes Novos",
                count: res.sales,
                meta: `Custo de Aquisição (CAC): ${formatCurrency(res.budget / (res.sales || 1))}`,
                conversion: `${activeValues.conv_sales.toFixed(0)}% Fechamento`,
                cssClass: 'stage-3'
            });
        }
        else if (niche === 'clinic') {
            stages.push({
                name: "Etapa 2: Contatos Iniciados",
                count: res.intermediate,
                meta: `Custo por Contato: ${formatCurrency(res.budget / (res.intermediate || 1))}`,
                conversion: `${activeValues.conv_chat.toFixed(0)}% Conversão`,
                cssClass: 'stage-2'
            });
            stages.push({
                name: "Etapa 3: Consultas Agendadas",
                count: res.intermediate2,
                meta: `Custo por Agendamento: ${formatCurrency(res.budget / (res.intermediate2 || 1))}`,
                conversion: `${activeValues.conv_schedule.toFixed(0)}% Agendado`,
                cssClass: 'stage-2'
            });
            stages.push({
                name: "Etapa 4: Procedimentos Fechados",
                count: res.sales,
                meta: `Custo de Aquisição (CAC): ${formatCurrency(res.budget / (res.sales || 1))}`,
                conversion: `${activeValues.conv_procedure.toFixed(0)}% Fechamento`,
                cssClass: 'stage-3'
            });
        }

        // Renderiza no container aplicando a redução de largura conforme desce o funil
        stages.forEach((stage, idx) => {
            const div = document.createElement('div');
            div.className = `funnel-stage ${stage.cssClass}`;
            
            // Calcula largura cônica proporcional
            const widthPct = 100 - (idx * 12);
            div.style.width = `${widthPct}%`;
            div.style.margin = '0 auto';

            const info = document.createElement('div');
            info.className = 'stage-info';

            const left = document.createElement('div');
            left.className = 'stage-left';
            
            const name = document.createElement('span');
            name.className = 'stage-name';
            name.textContent = stage.name;
            left.appendChild(name);

            const meta = document.createElement('span');
            meta.className = 'stage-meta';
            meta.textContent = stage.meta;
            left.appendChild(meta);

            info.appendChild(left);

            const right = document.createElement('div');
            right.className = 'stage-right';

            if (stage.conversion) {
                const conv = document.createElement('span');
                conv.className = 'stage-conversion';
                conv.textContent = stage.conversion;
                right.appendChild(conv);
            }

            const count = document.createElement('span');
            count.className = 'stage-count';
            count.textContent = formatNumber(stage.count, 0);
            right.appendChild(count);

            info.appendChild(right);
            div.appendChild(info);
            funnelGraphic.appendChild(div);
        });
    }

    // --- PROJEÇÃO DE ESCALA COM DIMINISHING RETURNS ---
    function renderScaleSimulation(niche, vals, currentResults) {
        scaleTableBody.innerHTML = '';
        
        const scenarios = [
            { label: 'Atual', multiplier: 1.0, isCurrent: true },
            { label: '+25% Escala', multiplier: 1.25, isCurrent: false },
            { label: '+50% Escala', multiplier: 1.5, isCurrent: false },
            { label: '+100% Escala (Dobrar)', multiplier: 2.0, isCurrent: false },
            { label: '+200% Escala (Triplicar)', multiplier: 3.0, isCurrent: false }
        ];

        scenarios.forEach(sc => {
            let scVals = { ...vals };
            scVals.budget = vals.budget * sc.multiplier;

            if (!sc.isCurrent) {
                // Fator de escala: quanto maior a escala, maior a degradação
                const scaleFactor = sc.multiplier - 1.0; 
                
                // 1. CPC aumenta (mais concorrência nos leilões)
                // Escala de 2x (+100%) aumenta o CPC em 15%
                scVals.cpc = vals.cpc * (1 + 0.15 * scaleFactor);

                // 2. Taxas de conversão caem (público menos qualificado/fração fria)
                // Escala de 2x (+100%) reduz a conversão de vendas em 10% relativo
                const degradationRatio = Math.max(0.6, 1 - 0.10 * scaleFactor);
                
                if (niche === 'ecommerce') {
                    scVals.conv_rate = vals.conv_rate * degradationRatio;
                } else if (niche === 'infoproduct') {
                    scVals.conv_sales = vals.conv_sales * degradationRatio;
                } else if (niche === 'localbiz') {
                    scVals.conv_sales = vals.conv_sales * degradationRatio;
                } else if (niche === 'clinic') {
                    scVals.conv_procedure = vals.conv_procedure * degradationRatio;
                }
            }

            // Executa cálculo
            const scRes = computeMetrics(niche, scVals);

            // Cria linha de tabela
            const tr = document.createElement('tr');
            if (sc.isCurrent) tr.style.fontWeight = 'bold';

            // Coluna Cenário
            const tdCen = document.createElement('td');
            const scBadge = document.createElement('span');
            scBadge.className = sc.isCurrent ? 'scale-badge-cur' : 'scale-badge-proj';
            scBadge.textContent = sc.label;
            tdCen.appendChild(scBadge);
            tr.appendChild(tdCen);

            // Coluna Orçamento
            const tdOr = document.createElement('td');
            tdOr.textContent = formatCurrency(scRes.budget);
            tr.appendChild(tdOr);

            // Coluna Cliques
            const tdCli = document.createElement('td');
            tdCli.textContent = formatNumber(scRes.clicks, 0);
            tr.appendChild(tdCli);

            // Coluna Leads/Contatos (E-commerce mostra Cliques)
            const tdMid = document.createElement('td');
            if (niche === 'ecommerce') {
                tdMid.textContent = formatNumber(scRes.clicks, 0);
            } else {
                tdMid.textContent = formatNumber(scRes.intermediate, 0);
            }
            tr.appendChild(tdMid);

            // Coluna Vendas
            const tdSales = document.createElement('td');
            tdSales.textContent = formatNumber(scRes.sales, 0);
            tr.appendChild(tdSales);

            // Coluna ROAS/ROI
            const tdRoas = document.createElement('td');
            // Formata com indicador colorido dependendo do ROAS
            let color = 'var(--text-primary)';
            if (scRes.roas < 1.5) color = 'var(--danger)';
            else if (scRes.roas < 3.0) color = 'var(--warning)';
            else color = 'var(--emerald)';
            
            tdRoas.innerHTML = `<span style="color: ${color}; font-weight: bold">${scRes.roas.toFixed(2)}</span> <span style="font-size: 0.75rem; color: var(--text-muted)">(${scRes.roi.toFixed(0)}% ROI)</span>`;
            tr.appendChild(tdRoas);

            // Coluna Lucro Projetado
            const tdProfit = document.createElement('td');
            let pColor = scRes.profit < 0 ? 'var(--danger)' : 'var(--emerald)';
            tdProfit.innerHTML = `<span style="color: ${pColor}; font-weight: bold">${formatCurrency(scRes.profit)}</span>`;
            tr.appendChild(tdProfit);

            scaleTableBody.appendChild(tr);
        });
    }

    // --- MOTOR HEURÍSTICO DE DIAGNÓSTICO DE IA ---
    function renderAIDiagnostic(niche, vals, res) {
        aiDiagnosticText.innerHTML = '';

        const paragraphs = [];
        const items = [];

        // 1. Diagnóstico Geral de ROAS
        if (res.roas < 1.5) {
            paragraphs.push(`⚠️ <strong>Métricas de Alta Criticidade identificadas:</strong> O ROAS projetado de <strong>${res.roas.toFixed(2)}</strong> está abaixo do ponto de equilíbrio recomendado para a operação de marketing digital da empresa. O retorno gerado não está compensando o custo dos anúncios e despesas extras.`);
        } else if (res.roas >= 1.5 && res.roas < 3.0) {
            paragraphs.push(`📈 <strong>Viabilidade Comercial Estável:</strong> Com um ROAS de <strong>${res.roas.toFixed(2)}</strong>, a operação de tráfego pago encontra-se em zona de sobrevivência comercial. Significa que há geração de caixa, porém o lucro líquido residual é baixo para permitir uma escala acelerada de orçamento.`);
        } else {
            paragraphs.push(`🚀 <strong>Estrutura de Alta Performance Comercial:</strong> O ROAS de <strong>${res.roas.toFixed(2)}</strong> indica uma campanha de excelente desempenho. Há margem saudável para escalar o orçamento sem comprometer a integridade e sustentabilidade financeira do negócio.`);
        }

        // 2. Análise de Gargalos Específicos
        if (niche === 'ecommerce') {
            // CTR
            if (vals.ctr < 1.2) {
                items.push({
                    text: `O CTR de <strong>${vals.ctr.toFixed(2)}%</strong> está abaixo do benchmark saudável (idealmente > 1.5%). Isso encarece os cliques e indica baixa atratividade criativa dos anúncios.`,
                    type: 'warning'
                });
            }
            // CPC
            if (vals.cpc > 2.0) {
                items.push({
                    text: `O CPC médio de <strong>${formatCurrency(vals.cpc)}</strong> está elevado. Refine segmentações de público ou teste novos públicos de topo de funil menos leiloados para forçar o custo para baixo.`,
                    type: 'warning'
                });
            }
            // Taxa de Conversão de Venda
            if (vals.conv_rate < 1.0) {
                items.push({
                    text: `A taxa de conversão do site (<strong>${vals.conv_rate.toFixed(2)}%</strong>) é o principal gargalo. O padrão saudável de e-commerce é acima de 1.2%. Recomendamos auditar velocidade do checkout, depoimentos e adicionar recuperações ativas via WhatsApp.`,
                    type: 'danger'
                });
            } else {
                items.push({
                    text: `A taxa de conversão final (<strong>${vals.conv_rate.toFixed(2)}%</strong>) está excelente, indicando um site com boa usabilidade e oferta competitiva.`,
                    type: 'success'
                });
            }
        }
        else if (niche === 'infoproduct') {
            // Conversão da Página de Captura
            if (vals.conv_page < 15) {
                items.push({
                    text: `Apenas <strong>${vals.conv_page}%</strong> dos cliques viram leads. Para infoprodutos, o ideal é converter acima de 25%. A copy ou a velocidade da página de captura precisa de ajustes imediatos.`,
                    type: 'danger'
                });
            }
            // Conversão de Venda
            if (vals.conv_sales < 1.5) {
                items.push({
                    text: `A taxa de conversão de venda (<strong>${vals.conv_sales.toFixed(1)}%</strong>) de leads está abaixo da média comum de lançamentos/perpétuos (ideal 2.0% a 3.0%). É crítico revisar o vídeo de vendas (VSL) ou estruturar fluxos automáticos de e-mail e recuperação.`,
                    type: 'warning'
                });
            }
            // CPL
            const cpl = res.budget / (res.intermediate || 1);
            if (cpl > 4.5) {
                items.push({
                    text: `O Custo por Lead (CPL) de <strong>${formatCurrency(cpl)}</strong> está alto. Otimize a oferta da recompensa digital ou reduza o CPC dos criativos.`,
                    type: 'warning'
                });
            }
        }
        else if (niche === 'localbiz') {
            // Custo por Contato
            const cpl = res.budget / (res.intermediate || 1);
            if (cpl > 5.0) {
                items.push({
                    text: `Custo por contato no WhatsApp (<strong>${formatCurrency(cpl)}</strong>) está alto para negócio local. O CPC de <strong>${formatCurrency(vals.cpc)}</strong> e a taxa de clique no botão do WhatsApp de <strong>${vals.conv_chat}%</strong> devem ser otimizados.`,
                    type: 'warning'
                });
            }
            // Conversão de Vendas Comercial
            if (vals.conv_sales < 10) {
                items.push({
                    text: `A taxa de conversão do WhatsApp para venda de <strong>${vals.conv_sales}%</strong> indica falha no processo de vendas interno (comercial/atendimento). O ideal é fechar mais de 15% das conversas qualificadas que entram. Treine o script de vendas da equipe comercial.`,
                    type: 'danger'
                });
            }
        }
        else if (niche === 'clinic') {
            const cac = res.budget / (res.sales || 1);
            // CAC
            if (cac > vals.ticket * 0.4) {
                items.push({
                    text: `O CAC (<strong>${formatCurrency(cac)}</strong>) está consumindo mais de 40% do valor do procedimento (<strong>${formatCurrency(vals.ticket)}</strong>). A jornada do paciente precisa ser melhorada para aumentar a conversão.`,
                    type: 'danger'
                });
            }
            // Taxas combinadas de agendamento e fechamento
            if (vals.conv_schedule < 30) {
                items.push({
                    text: `A taxa de agendamento (<strong>${vals.conv_schedule}%</strong>) das conversas iniciadas está abaixo do ideal. A secretária ou o SDR precisa de um fluxo de script focado em quebra de objeções de preço.`,
                    type: 'warning'
                });
            }
            if (vals.conv_procedure < 40) {
                items.push({
                    text: `A taxa de fechamento na consulta física (<strong>${vals.conv_procedure}%</strong>) está baixa. Melhore a proposta de valor e a ancoragem de preço na avaliação presencial do profissional de saúde.`,
                    type: 'warning'
                });
            }
        }

        // 3. Recomendações e Plano de Ação
        let recTitle = "🎯 <strong>Plano de Ação Recomendado:</strong>";
        let recs = [];
        if (res.roas < 1.5) {
            recs = [
                "Priorizar a otimização de taxas internas de conversão do funil comercial (site ou script de vendas) antes de tentar aumentar o orçamento de anúncios.",
                "Realizar auditoria técnica de carregamento e usabilidade de páginas e processos de fechamento.",
                "Reduzir o investimento nas campanhas menos eficientes do tráfego para estancar perdas imediatas."
            ];
        } else if (res.roas >= 1.5 && res.roas < 3.0) {
            recs = [
                "Aumentar gradualmente o orçamento em 15% a 25% a cada 7 dias para avaliar o comportamento do CPC e evitar a saturação de públicos (lei de retornos decrescentes).",
                "Focar na melhoria do Ticket Médio da operação (oferecendo Order Bumps, pacotes comerciais de combos de produtos ou upsells).",
                "Aumentar o foco em campanhas de remarketing para resgatar os leads frios gerados que não compraram."
            ];
        } else {
            let scaleVals = { ...vals, budget: vals.budget * 2, cpc: vals.cpc * 1.15 };
            if (niche === 'ecommerce') scaleVals.conv_rate = vals.conv_rate * 0.9;
            else if (niche === 'infoproduct') scaleVals.conv_sales = vals.conv_sales * 0.9;
            else if (niche === 'localbiz') scaleVals.conv_sales = vals.conv_sales * 0.9;
            else if (niche === 'clinic') scaleVals.conv_procedure = vals.conv_procedure * 0.9;

            recs = [
                "Iniciar plano acelerado de escala. O cenário de +100% de orçamento indica um lucro projetado sustentável de " + formatCurrency(computeMetrics(niche, scaleVals).profit) + ".",
                "Criar criativos adicionais para manter as campanhas atualizadas com novos públicos frios.",
                "Implementar novos produtos ou ofertas adicionais para aumentar o Lifetime Value (LTV) e consolidar ainda mais a operação lucrativa."
            ];
        }

        // Monta o HTML
        let html = '';
        paragraphs.forEach(p => {
            html += `<p>${p}</p>`;
        });

        if (items.length > 0) {
            html += `<p style="margin-top: 1rem; margin-bottom: 0.5rem;"><strong>Pontos Críticos Identificados no Funil:</strong></p>`;
            items.forEach(item => {
                html += `<div class="diag-item ${item.type}">${item.text}</div>`;
            });
        }

        html += `<p style="margin-top: 1rem; margin-bottom: 0.5rem;">${recTitle}</p>`;
        recs.forEach(rec => {
            html += `<div class="diag-item success">${rec}</div>`;
        });

        aiDiagnosticText.innerHTML = html;
    }

    // Custom Toast
    function showToast(message, type = 'success') {
        const oldToast = document.querySelector('.toast-notification');
        if (oldToast) oldToast.remove();

        const toast = document.createElement('div');
        toast.className = `toast-notification glass ${type}`;
        
        let icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
        if (type === 'error') {
            icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
        }

        toast.innerHTML = `${icon} <span>${message}</span>`;
        
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            padding: '12px 20px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            zIndex: '500',
            fontSize: '0.85rem',
            fontWeight: '600',
            color: type === 'error' ? '#ef4444' : '#10b981',
            border: type === 'error' ? '1px solid rgba(239, 68, 68, 0.25)' : '1px solid rgba(16, 185, 129, 0.25)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
            transform: 'translateY(100px)',
            opacity: '0',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        });

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.transform = 'translateY(0)';
            toast.style.opacity = '1';
        }, 50);

        setTimeout(() => {
            toast.style.transform = 'translateY(100px)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Inicializa a aplicação
    init();
});
