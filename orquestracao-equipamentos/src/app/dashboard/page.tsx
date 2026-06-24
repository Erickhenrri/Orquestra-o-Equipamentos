"use client";

import { useState, ElementType } from "react";
import { 
  Workflow, 
  User, 
  Plus, 
  FileText, 
  CheckSquare, 
  LayoutDashboard, 
  BarChart2, 
  Users,
  X,
  Building2,
  Printer,
  AlertCircle,
  Ban,
  ArrowRightCircle,
  Save,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Check,
  Eye,
  Inbox,
  FileDown,
  Search,
  Filter,
  Calendar,
  ReceiptText,
  Trash2
} from "lucide-react";

// --- TIPAGENS STRICTAS DO TYPESCRIPT ---
interface Equipamento {
  id: string;
  codigo: string; 
  modelo: string;
  serie: string;
  nfOrigem?: string;        
  dataEntradaOrigem?: string; 
}

interface TaxaFixaItem {
  id: string;
  equipamento: string;
  valor: string;
  qtd: string;
}

interface ComodatoItem {
  id: string;
  modelo: string;
  codigo: string;
  descricao: string;
  unitario: string;
  qtMes: string;
}

interface Pedido {
  id: string;
  data: string;
  vendedor: string;
  empresaContrato: string; 
  razaoSocial: string;
  contrato: string;
  cliente: string;
  cnpj: string;
  site: string;
  endereco: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
  tipo: string;
  equipamentosSaem: Equipamento[];
  acessoriosRetirar: Equipamento[];
  equipamentosEntram: Equipamento[];
  acessoriosInstalar: Equipamento[];
  statusGeral: string;
  statusSai: string;
  statusEntra: string;
  solicitante: string;
  telefone: string;
  email: string;
  observacao: string;
  erpCheckIndisponivel: boolean;
  erpCheckOutroContrato: boolean;
  pendenciaContratoTexto?: string;
  erpCheckTransferencia: boolean;
  erpCheckEmitenteNota: boolean;
  etapaAtual: number;
  
  // 4 - Faturamento
  faturamentoOpcao: string; 
  franqMonoPags: string;
  franqColorPags: string;
  franqTotalPags: string;
  franqMonoValor: string;
  franqColorValor: string;
  franqTotalValor: string;
  franqMonoExced: string;
  franqColorExced: string;
  
  pagPaginaMono: string;
  pagPaginaColor: string;
  
  taxasFixas: TaxaFixaItem[];
  taxaFixaPagMono: string;
  taxaFixaPagColor: string;
  
  locSimplesValor: string;
  locSimplesObs: string;
  
  comodatoItens: ComodatoItem[];
  
  etapaInternalProcess: number; 
  trackingProcessType: "Nenhum" | "Imobilização" | "Transferência";
}

type ArrayFields = 'equipamentosSaem' | 'acessoriosRetirar' | 'equipamentosEntram' | 'acessoriosInstalar' | 'comodatoItens';

// --- DADOS FICTÍCIOS INICIAIS ---
const mockSolicitacoesIniciais: Pedido[] = [
  {
    id: "REQ-001",
    data: "09/06/2026",
    vendedor: "Rafael Medeiros",
    empresaContrato: "00 - MBM Produtos",
    razaoSocial: "Terras Goianas Clinica Medica E Odontologica Ltda",
    contrato: "3648",
    cliente: "21495",
    cnpj: "28.796.557/0002-80",
    site: "", 
    endereco: "", 
    bairro: "", 
    cidade: "", 
    estado: "", 
    cep: "",
    tipo: "Troca",
    equipamentosSaem: [{ id: "1", codigo: "09110", modelo: "MULTIFUNCIONAL BROTHER MFCL6702DW", serie: "B6N147863", nfOrigem: "NF-88542", dataEntradaOrigem: "15/03/2024" }],
    acessoriosRetirar: [],
    equipamentosEntram: [{ id: "2", codigo: "09110", modelo: "MULTIFUNCIONAL BROTHER MFCL6702DW", serie: "B6N147601" }],
    acessoriosInstalar: [{ id: "3", codigo: "A-55", modelo: "Gabinete Adicional / Bandeja", serie: "S/N" }],
    statusGeral: "Em Andamento",
    statusSai: "-",
    statusEntra: "Aguardando Estoque",
    solicitante: "Ana Julia",
    telefone: "62 99531-1873",
    email: "aparecidadegoiania.go@amor.com",
    observacao: "SOLICITADO PELO SUPORTE",
    erpCheckIndisponivel: false,
    erpCheckOutroContrato: true,
    pendenciaContratoTexto: "4055", 
    erpCheckTransferencia: false,
    erpCheckEmitenteNota: false,
    etapaAtual: 3,
    faturamentoOpcao: "4.1",
    franqMonoPags: "2.000", franqColorPags: "0", franqTotalPags: "2.000",
    franqMonoValor: "350,00", franqColorValor: "0,00", franqTotalValor: "350,00",
    franqMonoExced: "0,05", franqColorExced: "0,45",
    pagPaginaMono: "", pagPaginaColor: "", taxasFixas: [], taxaFixaPagMono: "", taxaFixaPagColor: "", locSimplesValor: "", locSimplesObs: "", comodatoItens: [],
    etapaInternalProcess: 1, trackingProcessType: "Nenhum"
  },
  {
    id: "REQ-002",
    data: "08/06/2026",
    vendedor: "Kesley",
    empresaContrato: "02 - MBM Comercial",
    razaoSocial: "Maria Elias",
    contrato: "3120",
    cliente: "19882",
    cnpj: "11.222.333/0001-44",
    site: "", 
    endereco: "", 
    bairro: "", 
    cidade: "", 
    estado: "", 
    cep: "",
    tipo: "Troca",
    equipamentosSaem: [{ id: "1", codigo: "1022", modelo: "Brother MFC-L2740", serie: "U88293", nfOrigem: "NF-77412", dataEntradaOrigem: "10/01/2023" }],
    acessoriosRetirar: [],
    equipamentosEntram: [{ id: "2", codigo: "1041", modelo: "Brother DCP-L2540", serie: "U99112" }],
    acessoriosInstalar: [],
    statusGeral: "Pendente",
    statusSai: "Aguardando Retirada",
    statusEntra: "Em Transporte",
    solicitante: "Maria Elias",
    telefone: "(62) 97777-2222",
    email: "maria@teste.com",
    observacao: "Equipamento antigo apresentando falha no scanner.",
    erpCheckIndisponivel: false,
    erpCheckOutroContrato: false,
    pendenciaContratoTexto: "",
    erpCheckTransferencia: false,
    erpCheckEmitenteNota: false,
    etapaAtual: 4,
    faturamentoOpcao: "4.4",
    franqMonoPags: "", franqColorPags: "", franqTotalPags: "", franqMonoValor: "", franqColorValor: "", franqTotalValor: "", franqMonoExced: "", franqColorExced: "",
    pagPaginaMono: "", pagPaginaColor: "", taxasFixas: [], taxaFixaPagMono: "", taxaFixaPagColor: "", locSimplesValor: "180,00", locSimplesObs: "Isento de Franquia", comodatoItens: [],
    etapaInternalProcess: 1, trackingProcessType: "Nenhum"
  },
  {
    id: "REQ-003",
    data: "07/06/2026",
    vendedor: "Rafael Medeiros",
    empresaContrato: "00 - MBM Produtos",
    razaoSocial: "Bruno Quintiliano",
    contrato: "4012",
    cliente: "25100",
    cnpj: "44.555.666/0001-77",
    site: "", 
    endereco: "", 
    bairro: "", 
    cidade: "", 
    estado: "", 
    cep: "",
    tipo: "Devolução",
    equipamentosSaem: [{ id: "1", codigo: "3050", modelo: "Epson EcoTank L14150", serie: "X112233", nfOrigem: "", dataEntradaOrigem: "" }],
    acessoriosRetirar: [],
    equipamentosEntram: [],
    acessoriosInstalar: [],
    statusGeral: "Concluído",
    statusSai: "Equipamento no Estoque",
    statusEntra: "-",
    solicitante: "Bruno Quintiliano",
    telefone: "(62) 96666-3333",
    email: "bruno@teste.com",
    observacao: "Término de contrato.",
    erpCheckIndisponivel: false,
    erpCheckOutroContrato: false,
    pendenciaContratoTexto: "",
    erpCheckTransferencia: false,
    erpCheckEmitenteNota: true,
    etapaAtual: 6,
    faturamentoOpcao: "4.1",
    franqMonoPags: "", franqColorPags: "", franqTotalPags: "", franqMonoValor: "", franqColorValor: "", franqTotalValor: "", franqMonoExced: "", franqColorExced: "",
    pagPaginaMono: "", pagPaginaColor: "", taxasFixas: [], taxaFixaPagMono: "", taxaFixaPagColor: "", locSimplesValor: "", locSimplesObs: "", comodatoItens: [],
    etapaInternalProcess: 1, trackingProcessType: "Nenhum"
  },
  {
    id: "REQ-004",
    data: "09/06/2026",
    vendedor: "Ricardo",
    empresaContrato: "01 - Supricopy",
    razaoSocial: "Clinica Fisiogyn",
    contrato: "4105",
    cliente: "26010",
    cnpj: "12.345.678/0001-10",
    site: "", 
    endereco: "", 
    bairro: "", 
    cidade: "", 
    estado: "", 
    cep: "",
    tipo: "Inclusão Contrato Novo",
    equipamentosSaem: [],
    acessoriosRetirar: [],
    equipamentosEntram: [{ id: "2", codigo: "4011", modelo: "Lexmark MS431", serie: "Z456" }],
    acessoriosInstalar: [],
    statusGeral: "Em Aprovação",
    statusSai: "-",
    statusEntra: "-",
    solicitante: "Dra. Fernanda",
    telefone: "(62) 93333-6666",
    email: "fisiogyn@teste.com",
    observacao: "Upgrade de velocidade.",
    erpCheckIndisponivel: false,
    erpCheckOutroContrato: false,
    pendenciaContratoTexto: "",
    erpCheckTransferencia: false,
    erpCheckEmitenteNota: false,
    etapaAtual: 2,
    faturamentoOpcao: "4.3",
    franqMonoPags: "", franqColorPags: "", franqTotalPags: "", franqMonoValor: "", franqColorValor: "", franqTotalValor: "", franqMonoExced: "", franqColorExced: "",
    pagPaginaMono: "", pagPaginaColor: "", 
    taxasFixas: [
      { id: "t1", equipamento: "Notebook Mensal", valor: "150,00", qtd: "80" },
      { id: "t2", equipamento: "Multifuncional Mensal", valor: "250,00", qtd: "05" }
    ], 
    taxaFixaPagMono: "0,06", taxaFixaPagColor: "0,56", locSimplesValor: "", locSimplesObs: "", comodatoItens: [],
    etapaInternalProcess: 1, trackingProcessType: "Nenhum"
  }
];

export default function Dashboard() {

  // --- DICIONÁRIO DE SITES (SIMULANDO O ERP) ---
  const sitesERP: Record<string, { endereco: string, bairro: string, cidade: string, estado: string, cep: string }> = {
    "Principal": { endereco: "Qd 13 Lt 01/02 S/N", bairro: "Jardim Belo Horizonte", cidade: "Aparecida De Goiânia", estado: "GO", cep: "74976-030" },
    "Jalles Machado Santa Vitoria": { endereco: "Rodovia BR 365, Km 45", bairro: "Zona Rural", cidade: "Santa Vitória", estado: "MG", cep: "38320-000" },
    "Jalles Machado Goianesia": { endereco: "Fazenda São Pedro", bairro: "Zona Rural", cidade: "Goianésia", estado: "GO", cep: "76380-000" },
    "Outro": { endereco: "", bairro: "", cidade: "", estado: "", cep: "" }
  };

  const handleSiteChange = (novoSite: string) => {
    if (!editingPedido) return;
    const dadosSite = sitesERP[novoSite];
    if (dadosSite) {
      // Auto-preenche os endereços se existir no ERP
      setEditingPedido({ ...editingPedido, site: novoSite, ...dadosSite });
    } else {
      // Se for apenas digitação livre, atualiza só o nome
      setEditingPedido({ ...editingPedido, site: novoSite });
    }
  };


  const [usuariosList, setUsuariosList] = useState([
  { id: "1", nome: "Erick Henrique", nivel: "Editor" },
  { id: "2", nome: "Vitor Paulo", nivel: "Editor" },
  { id: "3", nome: "Camylla", nivel: "Visualizador" },
  { id: "4", nome: "Emily", nivel: "Visualizador" },
  { id: "5", nome: "Douglas Padilha", nivel: "Visualizador" },
  { id: "6", nome: "Betânia Medeiros", nivel: "Visualizador" },
]); 

  const [solicitacoes, setSolicitacoes] = useState<Pedido[]>(mockSolicitacoesIniciais);
  const [editingPedido, setEditingPedido] = useState<Pedido | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [activeTab, setActiveTab] = useState("acompanhamento"); 
  const [showDocumentPreview, setShowDocumentPreview] = useState(false);
  const [showInternalTrack, setShowInternalTrack] = useState(false);

  // Vendedores
  const [vendedoresList, setVendedoresList] = useState(["Rafael Medeiros", "Ricardo", "Kesley", "Ariana", "Vitor"]);
  const [newVendedorName, setNewVendedorName] = useState("");
  const [showAddVendedorInput, setShowVendedorInput] = useState(false);

  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTipo, setFilterTipo] = useState("Todos");
  const [filterStatus, setFilterStatus] = useState("Todos");
  const [filterData, setFilterData] = useState("");

  const pendentesCount = solicitacoes.filter(s => s.statusGeral === "Pendente").length;
  const aguardandoAprovacaoCount = solicitacoes.filter(s => s.statusGeral === "Em Aprovação").length;
  const listaAprovacoes = solicitacoes.filter(s => s.statusGeral === "Em Aprovação");

  const listaAcompanhamento = solicitacoes.filter(pedido => {
    const matchBusca = searchTerm === "" || 
      pedido.razaoSocial.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pedido.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pedido.contrato.includes(searchTerm) ||
      pedido.cliente.includes(searchTerm);
    
    const matchTipo = filterTipo === "Todos" || pedido.tipo === filterTipo;
    const matchStatus = filterStatus === "Todos" || 
      (filterStatus === "Pendentes" && pedido.statusGeral !== "Concluído" && pedido.statusGeral !== "Cancelado") ||
      (filterStatus === "Concluídos" && pedido.statusGeral === "Concluído") ||
      (filterStatus === "Cancelados" && pedido.statusGeral === "Cancelado");

    const matchData = filterData === "" || pedido.data.includes(filterData);
    const validParaAcompanhamento = pedido.statusGeral !== "Em Aprovação";

    return matchBusca && matchTipo && matchStatus && matchData && validParaAcompanhamento;
  });

  const handleOpenCreate = () => {
    const hoje = new Date().toLocaleDateString('pt-BR');
    const novoId = `REQ-${String(solicitacoes.length + 1).padStart(3, '0')}`;
    
    setEditingPedido({
      id: novoId,
      data: hoje,
      empresaContrato: "00 - MBM Produtos",
      vendedor: "Rafael Medeiros",
      razaoSocial: "",
      contrato: "",
      cliente: "",
      cnpj: "",
      site: "", 
      endereco: "", 
      bairro: "", 
      cidade: "", 
      estado: "", 
      cep: "",
      tipo: "Inclusão",
      equipamentosSaem: [],
      acessoriosRetirar: [],
      equipamentosEntram: [],
      acessoriosInstalar: [],
      statusGeral: "Pendente",
      statusSai: "-",
      statusEntra: "Aguardando Estoque",
      solicitante: "",
      telefone: "",
      email: "",
      observacao: "",
      erpCheckIndisponivel: false,
      erpCheckOutroContrato: false,
      pendenciaContratoTexto: "",
      erpCheckTransferencia: false,
      erpCheckEmitenteNota: false,
      etapaAtual: 1,
      faturamentoOpcao: "4.1",
      franqMonoPags: "", franqColorPags: "", franqTotalPags: "", franqMonoValor: "", franqColorValor: "", franqTotalValor: "", franqMonoExced: "", franqColorExced: "",
      pagPaginaMono: "", pagPaginaColor: "",
      taxasFixas: [], taxaFixaPagMono: "", taxaFixaPagColor: "",
      locSimplesValor: "", locSimplesObs: "",
      comodatoItens: [],
      etapaInternalProcess: 1, trackingProcessType: "Nenhum"
    });
    setIsNew(true);
    setShowInternalTrack(false);
  };

  const handleCloseModal = () => {
    setEditingPedido(null);
    setIsNew(false);
    setShowDocumentPreview(false);
    setShowInternalTrack(false);
  };

  const handleSave = () => {
    if (!editingPedido) return;
    if (isNew) {
      setSolicitacoes([editingPedido, ...solicitacoes]);
    } else {
      setSolicitacoes(prev => prev.map(s => s.id === editingPedido.id ? editingPedido : s));
    }
    handleCloseModal();
  };

  const handleAction = (novoStatusGeral: string) => {
    if (!editingPedido) return;
    let novaEtapa = editingPedido.etapaAtual;
    if (novoStatusGeral === "Em Aprovação") novaEtapa = 2;
    if (novoStatusGeral === "Cancelado" || novoStatusGeral === "Rejeitado") novaEtapa = 1;
    if (novoStatusGeral === "Em Andamento") novaEtapa = 3;

    const pedidoAtualizado: Pedido = { ...editingPedido, statusGeral: novoStatusGeral, etapaAtual: novaEtapa };
    if (isNew) { setSolicitacoes([pedidoAtualizado, ...solicitacoes]); } 
    else { setSolicitacoes(prev => prev.map(s => s.id === editingPedido.id ? pedidoAtualizado : s)); }
    handleCloseModal();
  };

  const handleQuickAction = (id: string, novoStatus: string) => {
    setSolicitacoes(prev => prev.map(s => {
      if (s.id === id) {
        let novaEtapa = s.etapaAtual;
        if (novoStatus === "Rejeitado") novaEtapa = 1;
        if (novoStatus === "Em Andamento") novaEtapa = 3;
        return { ...s, statusGeral: novoStatus, etapaAtual: novaEtapa };
      }
      return s;
    }));
  };

  const handleAddVendedor = () => {
    if (newVendedorName.trim() !== "") {
      setVendedoresList([...vendedoresList, newVendedorName.trim()]);
      if (editingPedido) { setEditingPedido({ ...editingPedido, vendedor: newVendedorName.trim() }); }
      setNewVendedorName("");
      setShowVendedorInput(false);
    }
  };

  const handleArrayChange = (field: ArrayFields, index: number, key: keyof Equipamento | keyof ComodatoItem, value: string) => {
    if (!editingPedido || activeTab === "acompanhamento") return; 
    const newArray = [...editingPedido[field]];
    newArray[index] = { ...newArray[index], [key]: value };
    setEditingPedido({ ...editingPedido, [field]: newArray });
  };
  const handleAddItem = (field: ArrayFields) => {
    if (!editingPedido || activeTab === "acompanhamento") return;
    if (field === 'comodatoItens') {
      setEditingPedido({ ...editingPedido, comodatoItens: [...editingPedido.comodatoItens, { id: Date.now().toString(), modelo: "", codigo: "", descricao: "", unitario: "", qtMes: "" }] });
    } else {
      setEditingPedido({ ...editingPedido, [field]: [...editingPedido[field], { id: Date.now().toString(), codigo: "", modelo: "", serie: "", nfOrigem: "", dataEntradaOrigem: "" }] });
    }
  };
  const handleRemoveItem = (field: ArrayFields, index: number) => {
    if (!editingPedido || activeTab === "acompanhamento") return;
    const newArray = [...editingPedido[field]];
    newArray.splice(index, 1);
    setEditingPedido({ ...editingPedido, [field]: newArray });
  };

  const handleAddTaxaFixa = () => {
    if (!editingPedido || activeTab === "acompanhamento") return;
    setEditingPedido({ ...editingPedido, taxasFixas: [...editingPedido.taxasFixas, { id: Date.now().toString(), equipamento: "", valor: "", qtd: "" }] });
  };
  const handleRemoveTaxaFixa = (id: string) => {
    if (!editingPedido || activeTab === "acompanhamento") return;
    setEditingPedido({ ...editingPedido, taxasFixas: editingPedido.taxasFixas.filter(t => t.id !== id) });
  };
  const handleTaxaFixaChange = (index: number, key: 'equipamento' | 'valor' | 'qtd', value: string) => {
    if (!editingPedido || activeTab === "acompanhamento") return;
    const updated = [...editingPedido.taxasFixas];
    updated[index] = { ...updated[index], [key]: value };
    setEditingPedido({ ...editingPedido, taxasFixas: updated });
  };

  const handlePrintDocument = () => {
    window.print();
  };

  const isReadOnly = activeTab === "acompanhamento";

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-300 pb-32 relative overflow-hidden">
      
      {/* CSS DE IMPRESSÃO BLINDADA (Corrigido margem e corte de página) */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          @page { size: A4 portrait; margin: 0 !important; }
          html, body {
            height: auto !important;
            overflow: visible !important;
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            margin: 0 !important;
            padding: 0 !important;
          }
          body * { visibility: hidden; }
          #print-container, #print-container * { visibility: visible; }
          #print-container { 
            position: absolute; 
            left: 0; 
            top: 0; 
            width: 100%;
            height: auto !important;
            min-height: 100vh;
            background: white;
            margin: 0; 
            padding: 0; 
          }
          .page-break { page-break-before: always; break-before: page; display: block; height: 0; }
        }
      `}} />

      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none print:hidden" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")` }} />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050B14_70%)] pointer-events-none print:hidden" />

      <div className="relative z-10 print:hidden">
        <header className="flex items-center justify-between px-8 py-4 border-b border-slate-800 bg-[#0A1526]/50 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0284C7]/10 rounded-lg border border-[#0284C7]/30">
              <Workflow className="w-5 h-5 text-[#38BDF8]" />
            </div>
            <span className="font-bold text-white tracking-wide">Orquestração Centro Operacional</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="text-right">
              <p className="text-sm font-medium text-white group-hover:text-[#38BDF8] transition-colors">Erick</p>
              <p className="text-xs text-slate-500">Administrador Comercial</p>
            </div>
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 group-hover:border-[#38BDF8] transition-colors">
              <User className="w-5 h-5 text-slate-400 group-hover:text-[#38BDF8]" />
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-8 mt-8">
          
          {/* MÓDULO 1: SOLICITAÇÕES */}
          {activeTab === 'solicitacoes' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-1">Solicitações</h1>
                  <p className="text-slate-500">Gerenciamento completo de movimentações</p>
                </div>
                <button onClick={handleOpenCreate} className="flex items-center gap-2 bg-[#0284C7] hover:bg-[#38BDF8] text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-[#0284C7]/20">
                  <Plus className="w-5 h-5" /> Criar Solicitação
                </button>
              </div>

              <div className="space-y-4">
                {solicitacoes.map((pedido) => (
                  <CardListagem key={pedido.id} pedido={pedido} onClick={() => { setEditingPedido({ ...pedido }); setIsNew(false); }} />
                ))}
              </div>
            </div>
          )}

          {/* MÓDULO 2: APROVAÇÕES */}
          {activeTab === 'aprovacao' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-1">Aprovações Pendentes</h1>
                  <p className="text-slate-500">Avalie e delibere sobre as movimentações bloqueadas</p>
                </div>
              </div>
              {listaAprovacoes.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 bg-[#0A1526]/50 border border-slate-800 border-dashed rounded-2xl">
                  <Inbox className="w-12 h-12 text-slate-600 mb-4" />
                  <h3 className="text-lg font-medium text-white mb-1">Tudo limpo por aqui!</h3>
                  <p className="text-slate-500 text-sm">Não há nenhuma solicitação aguardando sua aprovação no momento.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {listaAprovacoes.map((pedido) => (
                    <div key={pedido.id} className="bg-[#0A1526]/90 backdrop-blur-sm border border-purple-500/30 rounded-xl flex flex-col overflow-hidden shadow-[0_4px_20px_rgba(168,85,247,0.05)]">
                      <div className="bg-[#050B14] px-4 py-3 border-b border-slate-800 flex justify-between items-center">
                        <span className="text-sm font-bold text-[#38BDF8]">{pedido.id}</span>
                        <span className="text-xs px-2 py-0.5 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-400 font-medium">{pedido.tipo}</span>
                      </div>
                      <div className="p-4 flex-1 space-y-2">
                        <div>
                          <p className="text-xs font-semibold text-slate-500 tracking-wider mb-0.5">CLIENTE</p>
                          <p className="text-sm text-white font-medium truncate">{pedido.razaoSocial}</p>
                        </div>
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-xs font-semibold text-slate-500 tracking-wider mb-0.5">CONTRATO</p>
                            <p className="text-sm text-slate-300">{pedido.contrato}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-semibold text-slate-500 tracking-wider mb-0.5">DATA</p>
                            <p className="text-sm text-slate-300">{pedido.data}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 bg-[#050B14]/80 border-t border-slate-800 grid grid-cols-3 gap-2">
                        <button onClick={() => handleQuickAction(pedido.id, "Rejeitado")} className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors border border-transparent hover:border-rose-500/30">
                          <Ban className="w-4 h-4" /> <span className="text-[10px] font-bold uppercase">Rejeitar</span>
                        </button>
                        <button onClick={() => handleQuickAction(pedido.id, "Em Andamento")} className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors border border-transparent hover:border-emerald-500/30">
                          <Check className="w-4 h-4" /> <span className="text-[10px] font-bold uppercase">Aprovar</span>
                        </button>
                        <button onClick={() => { setEditingPedido({ ...pedido }); setIsNew(false); }} className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 text-[#38BDF8] transition-colors border border-transparent hover:border-[#38BDF8]/30">
                          <Eye className="w-4 h-4" /> <span className="text-[10px] font-bold uppercase">Visualizar</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* MÓDULO 3: ACOMPANHAMENTO */}
          {activeTab === 'acompanhamento' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-white mb-1">Acompanhamento Operacional</h1>
                <p className="text-slate-500">Filtre, pesquise e acompanhe o andamento dos processos sem alteração direta.</p>
              </div>

              {/* BARRA DE PESQUISA E FILTROS */}
              <div className="bg-[#0A1526]/80 border border-slate-800 rounded-xl p-4 mb-6 flex flex-col md:flex-row gap-4 items-center shadow-lg">
                <div className="relative w-full md:flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-slate-500" />
                  </div>
                  <input type="text" placeholder="Pesquisar por Razão Social, Pedido, Contrato ou Cliente MBM..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#050B14] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#38BDF8] transition-colors" />
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Filter className="h-4 w-4 text-slate-500" /></div>
                    <select value={filterTipo} onChange={e => setFilterTipo(e.target.value)} className="w-full md:w-[130px] pl-9 pr-3 py-2.5 bg-[#050B14] border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-[#38BDF8] appearance-none">
                      <option value="Todos">Todos os Tipos</option>
                      <option value="Inclusão">Inclusão</option>
                      <option value="Inclusão Contrato Novo">Inclusão Contrato Novo</option>
                      <option value="Inclusão Temporaria">Inclusão Temporária</option>
                      <option value="Troca">Troca</option>
                      <option value="Devolução">Devolução</option>
                    </select>
                  </div>
                  <div className="relative">
                    <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full md:w-[130px] px-3 py-2.5 bg-[#050B14] border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-[#38BDF8] appearance-none">
                      <option value="Todos">Todos os Estados</option>
                      <option value="Pendentes">Pendentes</option>
                      <option value="Concluídos">Concluídos</option>
                      <option value="Cancelados">Cancelados</option>
                    </select>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Calendar className="h-4 w-4 text-slate-500" /></div>
                    <input type="text" placeholder="Data (DD/MM)" value={filterData} onChange={e => setFilterData(e.target.value)} className="w-full md:w-[120px] pl-9 pr-3 py-2.5 bg-[#050B14] border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-[#38BDF8]" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {listaAcompanhamento.length === 0 ? (
                   <div className="text-center py-10 text-slate-500">Nenhum processo encontrado com esses filtros.</div>
                ) : (
                  listaAcompanhamento.map((pedido) => (
                    <CardListagem key={pedido.id} pedido={pedido} onClick={() => { setEditingPedido({ ...pedido }); setIsNew(false); }} />
                  ))
                )}
              </div>
            </div>
          )} 

          {/* MÓDULO 5: USUÁRIOS */}
          {activeTab === 'usuarios' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-1">Usuários</h1>
                  <p className="text-slate-500">Controle de acesso ao sistema</p>
                </div>
                <button className="flex items-center gap-2 bg-[#0284C7] hover:bg-[#38BDF8] text-white px-5 py-2.5 rounded-lg font-medium transition-colors">
                  <Plus className="w-5 h-5" /> Adicionar Usuário
                </button>
              </div>

              <div className="bg-[#0A1526]/80 border border-slate-800 rounded-overflow-hidden shadow-lg">
                {usuariosList.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border-b border-slate-800 last:border-0 hover:bg-[#050B14]/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-slate-400" />
                      </div>
                      <span className="font-medium text-white">{user.nome}</span>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-lg border ${user.nivel === 'Editor' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                      {user.nivel === 'Editor' ? <ShieldCheck className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      <span className="text-sm font-semibold">{user.nivel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>  {/* O fechamento do main que estava faltando */}
      </div>     {/* O fechamento da div que estava faltando */}

      {/* DOCK INFERIOR */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 print:hidden">
        <div className="flex items-end gap-2 px-4 py-3 bg-[#0A1526]/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <DockItem icon={FileText} label="Solicitações" active={activeTab === 'solicitacoes'} onClick={() => setActiveTab('solicitacoes')} notificationCount={pendentesCount} />
          <DockItem icon={CheckSquare} label="Aprovação" active={activeTab === 'aprovacao'} onClick={() => setActiveTab('aprovacao')} notificationCount={aguardandoAprovacaoCount} />
          <div className="w-px h-8 bg-slate-700/50 self-center mx-2"></div>
          <DockItem icon={LayoutDashboard} label="Acompanhamento" active={activeTab === 'acompanhamento'} onClick={() => setActiveTab('acompanhamento')} />
          <div className="w-px h-8 bg-slate-700/50 self-center mx-2"></div>
          <DockItem icon={Users} label="Usuários" active={activeTab === 'usuarios'} onClick={() => setActiveTab('usuarios')} />
        </div>
      </div>

      {/* MODAL GLOBAL DE EDIÇÃO / VISUALIZAÇÃO */}
      {editingPedido && !showDocumentPreview && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#050B14]/80 backdrop-blur-md print:hidden">
          <div className="w-full max-w-5xl bg-[#0A1526] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
            
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#050B14]">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-white">
                  {isNew ? "Criar Nova Solicitação" : `Detalhes do Pedido ${editingPedido.id}`}
                </h2>
                {isReadOnly && <span className="bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded text-xs border border-amber-500/20 flex items-center gap-1"><Eye className="w-3 h-3"/> Somente Leitura</span>}
              </div>
              <button onClick={handleCloseModal} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* CONTEÚDO DO MODAL - STACK VERTICAL PARA DAR ESPAÇO ÀS SÉRIES */}
            <div className={`p-6 overflow-y-auto space-y-8 flex flex-col ${isReadOnly ? 'opacity-90' : ''}`}>
              
              <div className="space-y-6 w-full">
                {/* 1 - IDENTIFICAÇÃO E DADOS GERAIS */}
                <div className="bg-[#050B14]/50 border border-slate-800 p-5 rounded-xl space-y-4">
                  <div className="flex justify-between items-center mb-2">
                     <h3 className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2"><Building2 className="w-4 h-4 text-[#38BDF8]"/> Identificação do Contrato</h3>
                     <div className="flex items-center gap-4">
                       <div className="flex items-center gap-2">
                         <label className="text-xs text-slate-500">Empresa:</label>
                         <select value={editingPedido.empresaContrato} disabled={isReadOnly} onChange={e => setEditingPedido({...editingPedido, empresaContrato: e.target.value})} className="bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1 text-sm text-white focus:outline-none">
                            <option value="00 - MBM Produtos">00 - MBM Produtos</option>
                            <option value="01 - Supricopy">01 - Supricopy</option>
                            <option value="02 - MBM Comercial">02 - MBM Comercial</option>
                            <option value="MBM Gestão">MBM Gestão</option>
                            <option value="RBM">RBM</option>
                         </select>
                       </div>
                       <div className="flex items-center gap-2 border-l border-slate-700 pl-4">
                         <label className="text-xs text-slate-500">Operação:</label>
                         <select value={editingPedido.tipo} disabled={isReadOnly} onChange={e => setEditingPedido({...editingPedido, tipo: e.target.value})} className="bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1 text-sm text-white focus:outline-none">
                            <option value="Inclusão">Inclusão</option>
                            <option value="Inclusão Contrato Novo">Inclusão Contrato Novo</option>
                            <option value="Inclusão Temporaria">Inclusão Temporária</option>
                            <option value="Troca">Troca</option>
                            <option value="Devolução">Devolução</option>
                         </select>
                       </div>
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2"><label className="text-xs text-slate-500 block mb-1">Razão Social</label><input type="text" readOnly={isReadOnly} value={editingPedido.razaoSocial} onChange={e => setEditingPedido({...editingPedido, razaoSocial: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                    <div><label className="text-xs text-slate-500 block mb-1">CNPJ</label><input type="text" readOnly={isReadOnly} value={editingPedido.cnpj} onChange={e => setEditingPedido({...editingPedido, cnpj: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                    <div><label className="text-xs text-slate-500 block mb-1">Nº Contrato</label><input type="text" readOnly={isReadOnly} value={editingPedido.contrato} onChange={e => setEditingPedido({...editingPedido, contrato: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                    
                    {/* Bloco de Localidade / Endereço */}
                    <div className="md:col-span-4 grid grid-cols-1 md:grid-cols-5 gap-4 border-y border-slate-800/50 py-3 my-1">
                      <div className="md:col-span-2">
                        <label className="text-xs text-[#38BDF8] font-bold block mb-1">Puxar Site ERP</label>
                        <select value={editingPedido.site} disabled={isReadOnly} onChange={e => handleSiteChange(e.target.value)} className="w-full bg-[#050B14] border border-[#38BDF8]/50 rounded-md px-3 py-2 text-sm text-[#38BDF8] focus:outline-none">
                          <option value="">Selecione um site ou digite livremente...</option>
                          <option value="Principal">Principal (Matriz)</option>
                          <option value="Jalles Machado Santa Vitoria">Jalles Machado Santa Vitoria</option>
                          <option value="Jalles Machado Goianesia">Jalles Machado Goianesia</option>
                          <option value="Outro">Outro (Em branco)</option>
                        </select>
                      </div>
                      <div className="md:col-span-3"><label className="text-xs text-slate-500 block mb-1">Endereço (Editável)</label><input type="text" readOnly={isReadOnly} value={editingPedido.endereco} onChange={e => setEditingPedido({...editingPedido, endereco: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                      <div className="md:col-span-2"><label className="text-xs text-slate-500 block mb-1">Bairro</label><input type="text" readOnly={isReadOnly} value={editingPedido.bairro} onChange={e => setEditingPedido({...editingPedido, bairro: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                      <div><label className="text-xs text-slate-500 block mb-1">Cidade</label><input type="text" readOnly={isReadOnly} value={editingPedido.cidade} onChange={e => setEditingPedido({...editingPedido, cidade: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                      <div><label className="text-xs text-slate-500 block mb-1">Estado (UF)</label><input type="text" readOnly={isReadOnly} value={editingPedido.estado} onChange={e => setEditingPedido({...editingPedido, estado: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                      <div><label className="text-xs text-slate-500 block mb-1">CEP</label><input type="text" readOnly={isReadOnly} value={editingPedido.cep} onChange={e => setEditingPedido({...editingPedido, cep: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                    </div>
                    {/* Fim Bloco Endereço */}

                    <div><label className="text-xs text-slate-500 block mb-1">Código do Cliente</label><input type="text" readOnly={isReadOnly} value={editingPedido.cliente} onChange={e => setEditingPedido({...editingPedido, cliente: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                    <div><label className="text-xs text-slate-500 block mb-1">E-mail</label><input type="text" readOnly={isReadOnly} value={editingPedido.email || ''} onChange={e => setEditingPedido({...editingPedido, email: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                    <div><label className="text-xs text-slate-500 block mb-1">Nome do Solicitante</label><input type="text" readOnly={isReadOnly} value={editingPedido.solicitante} onChange={e => setEditingPedido({...editingPedido, solicitante: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                    <div><label className="text-xs text-slate-500 block mb-1">Telefone Contato</label><input type="text" readOnly={isReadOnly} value={editingPedido.telefone} onChange={e => setEditingPedido({...editingPedido, telefone: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-sm text-white" /></div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/50 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="md:col-span-2">
                      <label className="text-xs text-slate-500 block mb-1">Vendedor Vinculado</label>
                      <select value={editingPedido.vendedor} disabled={isReadOnly} onChange={e => setEditingPedido({...editingPedido, vendedor: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none">
                        {vendedoresList.map((vend, vIdx) => (
                          <option key={vIdx} value={vend}>{vend}</option>
                        ))}
                      </select>
                    </div>
                    {!isReadOnly && (
                      <div>
                        {!showAddVendedorInput ? (
                          <button type="button" onClick={() => setShowVendedorInput(true)} className="flex items-center gap-1 text-xs text-[#38BDF8] hover:underline mb-2"><Plus className="w-3 h-3"/> Novo Vendedor</button>
                        ) : (
                          <div className="flex gap-1">
                            <input type="text" placeholder="Nome" value={newVendedorName} onChange={e => setNewVendedorName(e.target.value)} className="bg-[#050B14] border border-slate-700 text-xs rounded px-2 py-1.5 text-white flex-1" />
                            <button type="button" onClick={handleAddVendedor} className="bg-[#0284C7] p-1.5 rounded text-white text-xs"><Check className="w-3 h-3"/></button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* 2 e 3 - EQUIPAMENTOS COM LARGURA TOTAL */}
                <div className="bg-[#050B14]/50 border border-slate-800 p-5 rounded-xl space-y-4">
                  <h3 className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2"><Printer className="w-4 h-4 text-[#38BDF8]"/> Modelos Solicitados</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* EQUIPAMENTO QUE SAI */}
                    <div className="space-y-4 p-4 bg-rose-500/5 border border-rose-500/20 rounded-lg">
                      <h4 className="text-xs font-bold text-rose-400 border-b border-rose-500/20 pb-1 uppercase">Baixas (Saída)</h4>
                      <div>
                        <label className="text-[10px] text-rose-300 font-bold block mb-2 uppercase tracking-wide">Equipamentos a Retirar</label>
                        {editingPedido.equipamentosSaem.map((item, index) => (
                          <div key={item.id} className="space-y-2 border-b border-slate-800 pb-2 mb-2 last:border-0">
                            <div className="flex gap-2">
                              <input placeholder="Cód." readOnly={isReadOnly} value={item.codigo} onChange={e => handleArrayChange('equipamentosSaem', index, 'codigo', e.target.value)} className="w-[80px] bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                              <input placeholder="Modelo" readOnly={isReadOnly} value={item.modelo} onChange={e => handleArrayChange('equipamentosSaem', index, 'modelo', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                              <input placeholder="Série" readOnly={isReadOnly} value={item.serie} onChange={e => handleArrayChange('equipamentosSaem', index, 'serie', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                              {!isReadOnly && <button onClick={() => handleRemoveItem('equipamentosSaem', index)} className="text-slate-500 hover:text-rose-400"><X className="w-4 h-4" /></button>}
                            </div>
                            <div className="grid grid-cols-2 gap-2 pl-2 border-l border-rose-500/30">
                              <div><label className="text-[9px] text-slate-500 block">NF Origem (Auto)</label><input type="text" readOnly value={item.nfOrigem || ""} className="w-full bg-[#050B14] border-transparent text-slate-400 text-[11px] px-1 py-0.5 rounded focus:outline-none" /></div>
                              <div><label className="text-[9px] text-slate-500 block">Data Entrada (Auto)</label><input type="text" readOnly value={item.dataEntradaOrigem || ""} className="w-full bg-[#050B14] border-transparent text-slate-400 text-[11px] px-1 py-0.5 rounded focus:outline-none" /></div>
                            </div>
                          </div>
                        ))}
                        {!isReadOnly && <button onClick={() => handleAddItem('equipamentosSaem')} className="text-[10px] text-rose-400 hover:text-rose-300 flex items-center gap-1 mt-1"><Plus className="w-3 h-3"/> Adicionar Equipamento</button>}
                      </div>
                      <div className="pt-2">
                        <label className="text-[10px] text-rose-300 font-bold block mb-2 uppercase tracking-wide">Acessórios a Retirar</label>
                        {editingPedido.acessoriosRetirar.map((item, index) => (
                          <div key={item.id} className="flex gap-2 mb-2">
                            <input placeholder="Cód." readOnly={isReadOnly} value={item.codigo} onChange={e => handleArrayChange('acessoriosRetirar', index, 'codigo', e.target.value)} className="w-[80px] bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            <input placeholder="Acessório" readOnly={isReadOnly} value={item.modelo} onChange={e => handleArrayChange('acessoriosRetirar', index, 'modelo', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            <input placeholder="Série" readOnly={isReadOnly} value={item.serie} onChange={e => handleArrayChange('acessoriosRetirar', index, 'serie', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            {!isReadOnly && <button onClick={() => handleRemoveItem('acessoriosRetirar', index)} className="text-slate-500 hover:text-rose-400"><X className="w-4 h-4" /></button>}
                          </div>
                        ))}
                        {!isReadOnly && <button onClick={() => handleAddItem('acessoriosRetirar')} className="text-[10px] text-rose-400 hover:text-rose-300 flex items-center gap-1 mt-1"><Plus className="w-3 h-3"/> Adicionar Acessório</button>}
                      </div>
                      <div className="mt-4 pt-3 border-t border-rose-500/20">
                        <label className="text-[10px] text-rose-300 font-bold block mb-1 uppercase">Status Operacional da Baixa</label>
                        <input type="text" readOnly={isReadOnly} placeholder="Ex: Aguardando Retirada" value={editingPedido.statusSai} onChange={e => setEditingPedido({...editingPedido, statusSai: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-1.5 text-sm text-white" />
                      </div>
                    </div>

                    {/* EQUIPAMENTO QUE ENTRA */}
                    <div className="space-y-4 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
                      <h4 className="text-xs font-bold text-emerald-400 border-b border-emerald-500/20 pb-1 uppercase">Inclusões (Entrada)</h4>
                      <div>
                        <label className="text-[10px] text-emerald-300 font-bold block mb-2 uppercase tracking-wide">Equipamentos que Entram</label>
                        {editingPedido.equipamentosEntram.map((item, index) => (
                          <div key={item.id} className="flex gap-2 mb-2">
                            <input placeholder="Cód." readOnly={isReadOnly} value={item.codigo} onChange={e => handleArrayChange('equipamentosEntram', index, 'codigo', e.target.value)} className="w-[80px] bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            <input placeholder="Modelo" readOnly={isReadOnly} value={item.modelo} onChange={e => handleArrayChange('equipamentosEntram', index, 'modelo', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            <input placeholder="Série" readOnly={isReadOnly} value={item.serie} onChange={e => handleArrayChange('equipamentosEntram', index, 'serie', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            {!isReadOnly && <button onClick={() => handleRemoveItem('equipamentosEntram', index)} className="text-slate-500 hover:text-emerald-400"><X className="w-4 h-4" /></button>}
                          </div>
                        ))}
                        {!isReadOnly && <button onClick={() => handleAddItem('equipamentosEntram')} className="text-[10px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 mt-1"><Plus className="w-3 h-3"/> Adicionar Equipamento</button>}
                      </div>
                      <div className="pt-2">
                        <label className="text-[10px] text-emerald-300 font-bold block mb-2 uppercase tracking-wide">Acessórios a Instalar</label>
                        {editingPedido.acessoriosInstalar.map((item, index) => (
                          <div key={item.id} className="flex gap-2 mb-2">
                            <input placeholder="Cód." readOnly={isReadOnly} value={item.codigo} onChange={e => handleArrayChange('acessoriosInstalar', index, 'codigo', e.target.value)} className="w-[80px] bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            <input placeholder="Acessório" readOnly={isReadOnly} value={item.modelo} onChange={e => handleArrayChange('acessoriosInstalar', index, 'modelo', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            <input placeholder="Série" readOnly={isReadOnly} value={item.serie} onChange={e => handleArrayChange('acessoriosInstalar', index, 'serie', e.target.value)} className="flex-1 bg-[#0A1526] border border-slate-700 rounded-md px-2 py-1.5 text-xs text-white" />
                            {!isReadOnly && <button onClick={() => handleRemoveItem('acessoriosInstalar', index)} className="text-slate-500 hover:text-emerald-400"><X className="w-4 h-4" /></button>}
                          </div>
                        ))}
                        {!isReadOnly && <button onClick={() => handleAddItem('acessoriosInstalar')} className="text-[10px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 mt-1"><Plus className="w-3 h-3"/> Adicionar Acessório</button>}
                      </div>
                      <div className="mt-4 pt-3 border-t border-emerald-500/20">
                        <label className="text-[10px] text-emerald-300 font-bold block mb-1 uppercase">Status Operacional da Entrega</label>
                        <input type="text" readOnly={isReadOnly} placeholder="Ex: Separado no Estoque" value={editingPedido.statusEntra} onChange={e => setEditingPedido({...editingPedido, statusEntra: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-1.5 text-sm text-white" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* 4 - FATURAMENTO */}
                <div className="bg-[#050B14]/50 border border-slate-800 p-5 rounded-xl space-y-4">
                  <h3 className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2"><ReceiptText className="w-4 h-4 text-[#38BDF8]"/> 4 - Configurações de Faturamento</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-xs text-slate-400 block">Opção Contratual:</label>
                      <select value={editingPedido.faturamentoOpcao} disabled={isReadOnly} onChange={e => setEditingPedido({...editingPedido, faturamentoOpcao: e.target.value})} className="w-full bg-[#0A1526] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none">
                        <option value="4.1">4.1 - Franquia Mensal Definida</option>
                        <option value="4.2">4.2 - Locação por Página Produzida</option>
                        <option value="4.3">4.3 - Taxa Fixa + Páginas</option>
                        <option value="4.4">4.4 - Locação Simples (Sem Peças)</option>
                        <option value="4.5">4.5 - Regime de Comodato Especial</option>
                      </select>
                    </div>

                    {/* 4.1 Franquia */}
                    {editingPedido.faturamentoOpcao === "4.1" && (
                      <div className="md:col-span-3 grid grid-cols-3 gap-2 bg-[#050B14] p-3 rounded-lg border border-slate-800 animate-in fade-in text-xs">
                        <div className="col-span-3 grid grid-cols-4 gap-2">
                           <div className="font-bold text-slate-500">Descrição</div>
                           <div className="font-bold text-center text-[#38BDF8]">Mono</div>
                           <div className="font-bold text-center text-amber-500">Color</div>
                           <div className="font-bold text-center text-emerald-400">Total</div>
                           
                           <div className="text-slate-400 flex items-center">Franquia (Págs)</div>
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqMonoPags} onChange={e => setEditingPedido({...editingPedido, franqMonoPags: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-white border border-slate-700 text-center" />
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqColorPags} onChange={e => setEditingPedido({...editingPedido, franqColorPags: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-white border border-slate-700 text-center" />
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqTotalPags} onChange={e => setEditingPedido({...editingPedido, franqTotalPags: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-white border border-slate-700 text-center" />

                           <div className="text-slate-400 flex items-center">Valor Mensal R$</div>
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqMonoValor} onChange={e => setEditingPedido({...editingPedido, franqMonoValor: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-white border border-slate-700 text-center" />
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqColorValor} onChange={e => setEditingPedido({...editingPedido, franqColorValor: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-white border border-slate-700 text-center" />
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqTotalValor} onChange={e => setEditingPedido({...editingPedido, franqTotalValor: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-emerald-400 font-bold border border-slate-700 text-center" />

                           <div className="text-slate-400 flex items-center">Excedente R$</div>
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqMonoExced} onChange={e => setEditingPedido({...editingPedido, franqMonoExced: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-white border border-slate-700 text-center" />
                           <input type="text" readOnly={isReadOnly} value={editingPedido.franqColorExced} onChange={e => setEditingPedido({...editingPedido, franqColorExced: e.target.value})} className="bg-[#0A1526] p-1.5 rounded text-white border border-slate-700 text-center" />
                           <div className="bg-slate-800/50 p-1.5 rounded border border-slate-700"></div>
                        </div>
                      </div>
                    )}

                    {/* 4.2 Locação por Página */}
                    {editingPedido.faturamentoOpcao === "4.2" && (
                      <div className="md:col-span-3 grid grid-cols-2 gap-2 bg-[#050B14] p-3 rounded-lg border border-slate-800 animate-in fade-in">
                        <div><label className="text-[10px] text-slate-500">Valor Página Mono R$</label><input type="text" readOnly={isReadOnly} value={editingPedido.pagPaginaMono} onChange={e => setEditingPedido({...editingPedido, pagPaginaMono: e.target.value})} className="w-full bg-[#0A1526] text-xs text-white p-1.5 rounded border border-slate-700" /></div>
                        <div><label className="text-[10px] text-slate-500">Valor Página Color R$</label><input type="text" readOnly={isReadOnly} value={editingPedido.pagPaginaColor} onChange={e => setEditingPedido({...editingPedido, pagPaginaColor: e.target.value})} className="w-full bg-[#0A1526] text-xs text-white p-1.5 rounded border border-slate-700" /></div>
                      </div>
                    )}

                    {/* 4.3 Taxa Fixa Multipla */}
                    {editingPedido.faturamentoOpcao === "4.3" && (
                      <div className="md:col-span-3 bg-[#050B14] p-3 rounded-lg border border-slate-800 animate-in fade-in space-y-3">
                        <div className="flex justify-between items-center"><p className="text-[10px] font-bold uppercase text-purple-400">Taxas Fixas Mensais</p>
                          {!isReadOnly && <button type="button" onClick={handleAddTaxaFixa} className="text-[10px] bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded flex items-center gap-1"><Plus className="w-3 h-3"/> Adicionar Taxa</button>}
                        </div>
                        <div className="space-y-2">
                          {editingPedido.taxasFixas.map((taxa, tIdx) => (
                            <div key={taxa.id} className="flex gap-2 items-center">
                              <input placeholder="Ex: Notebook Mensal" readOnly={isReadOnly} value={taxa.equipamento} onChange={e => handleTaxaFixaChange(tIdx, 'equipamento', e.target.value)} className="flex-1 bg-[#0A1526] p-1.5 rounded text-xs text-white border border-slate-700" />
                              <input placeholder="R$ Valor" readOnly={isReadOnly} value={taxa.valor} onChange={e => handleTaxaFixaChange(tIdx, 'valor', e.target.value)} className="w-24 bg-[#0A1526] p-1.5 rounded text-xs text-white border border-slate-700" />
                              <input placeholder="Qtd Un." readOnly={isReadOnly} value={taxa.qtd} onChange={e => handleTaxaFixaChange(tIdx, 'qtd', e.target.value)} className="w-16 bg-[#0A1526] p-1.5 rounded text-xs text-white border border-slate-700" />
                              {!isReadOnly && <button type="button" onClick={() => handleRemoveTaxaFixa(taxa.id)} className="text-rose-400"><Trash2 className="w-3.5 h-3.5"/></button>}
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                           <div><label className="text-[10px] text-slate-500">Valor Pág Mono R$</label><input type="text" readOnly={isReadOnly} value={editingPedido.taxaFixaPagMono} onChange={e => setEditingPedido({...editingPedido, taxaFixaPagMono: e.target.value})} className="w-full bg-[#0A1526] text-xs text-white p-1.5 rounded border border-slate-700 mt-1" /></div>
                           <div><label className="text-[10px] text-slate-500">Valor Pág Color R$</label><input type="text" readOnly={isReadOnly} value={editingPedido.taxaFixaPagColor} onChange={e => setEditingPedido({...editingPedido, taxaFixaPagColor: e.target.value})} className="w-full bg-[#0A1526] text-xs text-white p-1.5 rounded border border-slate-700 mt-1" /></div>
                        </div>
                      </div>
                    )}

                    {/* 4.4 Locação Simples */}
                    {editingPedido.faturamentoOpcao === "4.4" && (
                      <div className="md:col-span-3 bg-[#050B14] p-3 rounded-lg border border-slate-800 animate-in fade-in space-y-2">
                        <div>
                          <label className="text-[10px] text-slate-500">Valor Fixo da Locação Simples Mensal R$</label>
                          <input type="text" readOnly={isReadOnly} value={editingPedido.locSimplesValor} onChange={e => setEditingPedido({...editingPedido, locSimplesValor: e.target.value})} className="w-full bg-[#0A1526] text-xs text-white p-1.5 rounded mt-1 border border-slate-700" />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-500">Observação da Locação</label>
                          <input type="text" readOnly={isReadOnly} placeholder="Ex: Isento de Franquia" value={editingPedido.locSimplesObs} onChange={e => setEditingPedido({...editingPedido, locSimplesObs: e.target.value})} className="w-full bg-[#0A1526] text-xs text-white p-1.5 rounded mt-1 border border-slate-700" />
                        </div>
                      </div>
                    )}

                    {/* 4.5 Comodato Múltiplo */}
                    {editingPedido.faturamentoOpcao === "4.5" && (
                      <div className="md:col-span-3 bg-[#050B14] p-3 rounded-lg border border-slate-800 animate-in fade-in space-y-3">
                         <div className="flex justify-between items-center"><p className="text-[10px] font-bold uppercase text-[#38BDF8]">Itens de Comodato Mensal</p>
                          {!isReadOnly && <button type="button" onClick={() => handleAddItem('comodatoItens')} className="text-[10px] bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/30 px-2 py-0.5 rounded flex items-center gap-1"><Plus className="w-3 h-3"/> Adicionar Suprimento</button>}
                        </div>
                        <div className="space-y-2">
                          {editingPedido.comodatoItens.map((item, cIdx) => (
                            <div key={item.id} className="grid grid-cols-12 gap-1 border-b border-slate-800 pb-2 mb-2">
                               <input placeholder="Modelo" readOnly={isReadOnly} value={item.modelo} onChange={e => handleArrayChange('comodatoItens', cIdx, 'modelo', e.target.value)} className="col-span-3 bg-[#0A1526] p-1.5 rounded text-[10px] text-white border border-slate-700" />
                               <input placeholder="Cód." readOnly={isReadOnly} value={item.codigo} onChange={e => handleArrayChange('comodatoItens', cIdx, 'codigo', e.target.value)} className="col-span-2 bg-[#0A1526] p-1.5 rounded text-[10px] text-white border border-slate-700" />
                               <input placeholder="Descrição do Suprimento" readOnly={isReadOnly} value={item.descricao} onChange={e => handleArrayChange('comodatoItens', cIdx, 'descricao', e.target.value)} className="col-span-4 bg-[#0A1526] p-1.5 rounded text-[10px] text-white border border-slate-700" />
                               <input placeholder="R$ Unit" readOnly={isReadOnly} value={item.unitario} onChange={e => handleArrayChange('comodatoItens', cIdx, 'unitario', e.target.value)} className="col-span-1 bg-[#0A1526] p-1.5 rounded text-[10px] text-white border border-slate-700" />
                               <input placeholder="Qtd" readOnly={isReadOnly} value={item.qtMes} onChange={e => handleArrayChange('comodatoItens', cIdx, 'qtMes', e.target.value)} className="col-span-1 bg-[#0A1526] p-1.5 rounded text-[10px] text-white border border-slate-700" />
                               {!isReadOnly && <button type="button" onClick={() => handleRemoveItem('comodatoItens', cIdx)} className="col-span-1 flex items-center justify-center text-rose-400"><X className="w-3.5 h-3.5"/></button>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold mb-2 flex items-center gap-2"><AlertCircle className="w-4 h-4"/> OBSERVAÇÕES INTERNAS / SUPORTE</label>
                  <textarea readOnly={isReadOnly} value={editingPedido.observacao} onChange={e => setEditingPedido({...editingPedido, observacao: e.target.value})} className="w-full h-16 bg-[#050B14] border border-slate-700 rounded-lg p-3 text-sm text-white focus:outline-none" />
                </div>
              </div>

              {/* === BLOCO 2: ACOMPANHAMENTO E ERP === */}
              <div className="w-full border-t border-slate-800 pt-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* LADO ESQUERDO DA NOVA LINHA: ERP E IMPEDITIVOS */}
                <div className="space-y-6">
                  <div className="bg-[#0A1526] border border-slate-800 p-4 rounded-xl space-y-4">
                    <div className="border-b border-slate-800 pb-2 flex justify-between items-center">
                      <h3 className="text-xs text-rose-400 font-bold uppercase tracking-wider flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" /> Trava Contábil & Filiais
                      </h3>
                    </div>

                    {editingPedido.tipo !== "Devolução" ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-[#050B14] border border-slate-800">
                          <label className="text-xs font-medium text-slate-300 flex items-center gap-2">
                            <input type="checkbox" disabled={isReadOnly} checked={editingPedido.erpCheckIndisponivel} onChange={e => setEditingPedido({...editingPedido, erpCheckIndisponivel: e.target.checked})} className="accent-rose-500" /> Equipamento em Imobilização
                          </label>
                          <button onClick={() => { setEditingPedido({...editingPedido, trackingProcessType: "Imobilização"}); setShowInternalTrack(true); }} className="text-[11px] text-[#38BDF8] flex items-center gap-1 hover:underline"><Eye className="w-3 h-3"/> Ver Fluxo</button>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-[#050B14] border border-slate-800">
                          <label className="text-xs font-medium text-slate-300 flex items-center gap-2">
                            <input type="checkbox" disabled={isReadOnly} checked={editingPedido.erpCheckTransferencia} onChange={e => setEditingPedido({...editingPedido, erpCheckTransferencia: e.target.checked})} className="accent-rose-500" /> Equipamento em Transferência
                          </label>
                          <button onClick={() => { setEditingPedido({...editingPedido, trackingProcessType: "Transferência"}); setShowInternalTrack(true); }} className="text-[11px] text-[#38BDF8] flex items-center gap-1 hover:underline"><Eye className="w-3 h-3"/> Ver Fluxo</button>
                        </div>
                        <div className="flex flex-col gap-1.5 p-2 rounded-lg bg-[#050B14] border border-slate-800">
                          <label className="text-xs font-medium text-slate-300 flex items-center gap-2">
                            <input type="checkbox" disabled={isReadOnly} checked={editingPedido.erpCheckOutroContrato} onChange={e => setEditingPedido({...editingPedido, erpCheckOutroContrato: e.target.checked})} className="accent-rose-500" /> Equipamento preso em Contrato
                          </label>
                          {editingPedido.erpCheckOutroContrato && (
                            <div className="ml-5 flex items-center gap-2 mt-1">
                              <span className="text-xs text-slate-500">Contrato Ativo:</span>
                              <input type="text" readOnly={isReadOnly} placeholder="Nº" value={editingPedido.pendenciaContratoTexto || ''} onChange={e => setEditingPedido({...editingPedido, pendenciaContratoTexto: e.target.value})} className="w-20 bg-[#0A1526] border border-slate-700 rounded px-2 py-0.5 text-xs text-white focus:outline-none" />
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="p-2 text-xs text-emerald-400 bg-emerald-500/10 rounded border border-emerald-500/20">
                        Devoluções não possuem travas fiscais impeditivas.
                      </div>
                    )}
                  </div>

                  {/* TIMELINE INTERNA (Aparece ao clicar em "Ver Fluxo") */}
                  {showInternalTrack && editingPedido.trackingProcessType !== "Nenhum" && (
                    <div className="bg-[#0b1e36] border border-[#38BDF8]/30 p-4 rounded-xl space-y-3 animate-in slide-in-from-top-4">
                      <div className="flex justify-between items-center border-b border-slate-700 pb-1">
                        <h4 className="text-xs font-bold text-[#38BDF8] uppercase tracking-wide">Linha Interna: {editingPedido.trackingProcessType}</h4>
                        <button onClick={() => setShowInternalTrack(false)} className="text-slate-400 hover:text-white"><X className="w-4 h-4"/></button>
                      </div>
                      <div className="space-y-3 text-xs pt-1">
                        <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"/> <p className="text-slate-200">Iniciado por Você (Suporte)</p></div>
                        <div className={`flex items-center gap-2 ${editingPedido.etapaInternalProcess >= 2 ? 'opacity-100':'opacity-40'}`}><div className={`w-1.5 h-1.5 rounded-full ${editingPedido.etapaInternalProcess >= 2 ? 'bg-emerald-400':'bg-slate-600'}`}/> <p className="text-slate-200">Estoque Separado (Emily)</p></div>
                        <div className={`flex items-center gap-2 ${editingPedido.etapaInternalProcess >= 3 ? 'opacity-100':'opacity-40'}`}><div className={`w-1.5 h-1.5 rounded-full ${editingPedido.etapaInternalProcess >= 3 ? 'bg-emerald-400':'bg-slate-600'}`}/> <p className="text-slate-200">Liberado para Faturar</p></div>
                      </div>
                      <div className="pt-2 flex justify-between items-center border-t border-slate-800 mt-2">
                        <span className="text-[9px] text-slate-400 uppercase font-bold">Simular:</span>
                        <select value={editingPedido.etapaInternalProcess} onChange={e => setEditingPedido({...editingPedido, etapaInternalProcess: Number(e.target.value)})} className="bg-[#050B14] text-[10px] text-white rounded p-0.5 border border-slate-700 focus:outline-none">
                          <option value="1">1. Solicitado</option>
                          <option value="2">2. Emily (Estoque)</option>
                          <option value="3">3. Disponível</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* LADO DIREITO DA NOVA LINHA: TIMELINE PRINCIPAL E PDF */}
                <div className="space-y-6">
                  
                  <div className="bg-[#0A1526] border border-slate-800 p-4 rounded-xl space-y-4">
                    <div className="border-b border-slate-800 pb-2">
                      <h3 className="text-xs text-white font-bold uppercase tracking-wider flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#38BDF8]" /> Linha do Tempo do Fluxo
                      </h3>
                    </div>

                    <div className="relative border-l border-slate-800 ml-2.5 pl-4 space-y-5 text-xs">
                      {editingPedido.tipo === "Devolução" ? (
                        <>
                          <TimelineStep title="Triagem / Aprovação" description="Análise Comercial" status={editingPedido.etapaAtual >= 1 ? "done" : "waiting"} />
                          <TimelineStep title="[RET] Dev. de Equipamento" description="Início do ERP" status={editingPedido.etapaAtual === 2 ? "current" : editingPedido.etapaAtual > 2 ? "done" : "waiting"} />
                          <TimelineStep title="[RET] Emitir NFE Devolucao" description="Faturamento" status={editingPedido.etapaAtual === 3 ? "current" : editingPedido.etapaAtual > 3 ? "done" : "waiting"} />
                          <TimelineStep title="[RET] Aguard. Devolucao" description="NF Emitida" status={editingPedido.etapaAtual === 4 ? "current" : editingPedido.etapaAtual > 4 ? "done" : "waiting"} />
                          <TimelineStep title="[RET] Ret. Equipamento ao Estoque" description="No Estoque" status={editingPedido.etapaAtual >= 5 ? "done" : "waiting"} />
                        </>
                      ) : (
                        <>
                          <TimelineStep title="Triagem / Aprovação" description="Análise Comercial" status={editingPedido.etapaAtual >= 1 ? "done" : "waiting"} />
                          <TimelineStep title="Remessa de Equipamentos" description="Início do ERP" status={editingPedido.etapaAtual === 2 ? "current" : editingPedido.etapaAtual > 2 ? "done" : "waiting"} />
                          <TimelineStep title="Incluir Equip em Contrato" description="Faturamento" status={editingPedido.etapaAtual === 3 ? "current" : editingPedido.etapaAtual > 3 ? "done" : "waiting"} />
                          <TimelineStep title="Saiu para Entrega" description="Logística" status={editingPedido.etapaAtual === 4 ? "current" : editingPedido.etapaAtual > 4 ? "done" : "waiting"} />
                          <TimelineStep title="Entregue" description="Processo Finalizado" status={editingPedido.etapaAtual >= 5 ? "done" : "waiting"} />
                        </>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                      <label className="text-[10px] text-slate-500 uppercase font-bold">Simular Ponto Atual:</label>
                      <select value={editingPedido.etapaAtual} onChange={e => setEditingPedido({...editingPedido, etapaAtual: Number(e.target.value)})} className="bg-[#050B14] border border-slate-700 rounded px-2 py-0.5 text-xs text-white focus:outline-none">
                        <option value="1">1. Triagem/Aprovação</option>
                        <option value="2">2. Criação Processo ERP</option>
                        <option value="3">3. Emissão NFE</option>
                        <option value="4">4. Logística/Estoque</option>
                        <option value="5">5. Concluído</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 bg-[#38BDF8]/10 border border-[#38BDF8]/20 rounded-xl space-y-3">
                    <h3 className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider">Formalização</h3>
                    <p className="text-xs text-slate-300">Gere o documento oficial no padrão MBM Solução em Impressão.</p>
                    <button onClick={() => setShowDocumentPreview(true)} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#0A1526] border border-[#38BDF8]/50 hover:bg-[#38BDF8] text-[#38BDF8] hover:text-[#050B14] rounded-lg text-sm font-semibold transition-colors">
                      <FileDown className="w-4 h-4" /> Visualizar Formulário Word/PDF
                    </button>
                  </div>
                </div>

              </div>

            </div>

            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-[#050B14]">
              <div className="flex gap-3">
                {isReadOnly ? (
                  <button onClick={() => handleAction("Cancelado")} className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-lg text-sm font-medium transition-colors">
                    <Ban className="w-4 h-4" /> Processo Cancelado
                  </button>
                ) : (
                  <>
                    {editingPedido.statusGeral === "Em Aprovação" ? (
                      <>
                        <button onClick={() => handleAction("Rejeitado")} className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-lg text-sm font-medium transition-colors">
                          <Ban className="w-4 h-4" /> Rejeitar
                        </button>
                        <button onClick={() => handleAction("Em Andamento")} className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-lg text-sm font-medium transition-colors">
                          <Check className="w-4 h-4" /> Aprovar Pedido
                        </button>
                      </>
                    ) : (
                      <>
                        {!isNew && (
                          <button onClick={() => handleAction("Cancelado")} className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-lg text-sm font-medium transition-colors">
                            <Ban className="w-4 h-4" /> Pedido Cancelado
                          </button>
                        )}
                        <button onClick={() => handleAction("Em Aprovação")} className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/20 rounded-lg text-sm font-medium transition-colors">
                          <ArrowRightCircle className="w-4 h-4" /> {isNew ? "Criar e Enviar para Aprovação" : "Ir para Aprovação"}
                        </button>
                      </>
                    )}
                  </>
                )}
              </div>

              {!isReadOnly ? (
                <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-[#0284C7] hover:bg-[#38BDF8] text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-[#0284C7]/20">
                  {isNew ? <><Send className="w-4 h-4" /> Salvar Rascunho</> : <><Save className="w-4 h-4" /> Salvar Alterações</>}
                </button>
              ) : (
                <button onClick={handleCloseModal} className="flex items-center gap-2 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition-colors">
                  Fechar Visualização
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL DE VISUALIZAÇÃO DO DOCUMENTO OFICIAL (PROTOTIPADO EM FORMATO A4 FIEL)
          ========================================================================= */}
      
      {/* CSS INJETADO PARA FORÇAR IMPRESSÃO A4 (Corrige página torta e corte da folha 2) */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          @page { size: A4 portrait; margin: 0; }
          html, body, .min-h-screen { 
            height: auto !important; 
            overflow: visible !important; 
          }
        }
      `}} />

      
      <div id="print-container" className="hidden print:block absolute top-0 left-0 w-full bg-white text-black z-[9999]">
        {showDocumentPreview && editingPedido && (
          <div className="w-[210mm] mx-auto text-[10px] leading-normal p-0 font-sans">
            
            {/* --- PÁGINA 1: IDENTIFICAÇÃO E EQUIPAMENTOS --- */}
            <div className="min-h-[297mm] flex flex-col justify-between" style={{ padding: '10mm 15mm' }}>
              <div>
                <div className="flex items-center justify-between border-b-2 border-blue-600 pb-2 mb-4">
                  <div className="w-1/4 text-center">
                    <h1 className="text-2xl font-black text-blue-800 tracking-tighter mb-1">MBM</h1>
                    <p className="text-[7px] text-red-600 font-bold uppercase">Solução em Impressão</p>
                  </div>
                  <div className="w-3/4 text-center border-l-2 border-blue-600 pl-4">
                    <h2 className="text-xs font-bold mb-2 tracking-wide">SISTEMA DE GESTÃO DE QUALIDADE ISO 9001:2008</h2>
                    <div className="flex justify-between text-[9px] text-gray-700 font-semibold px-2">
                      <span>Pedido Locação</span>
                      <span className="border-l border-gray-400 pl-2">Filial: {editingPedido.empresaContrato}</span>
                      <span className="border-l border-gray-400 pl-2">Formulário: 05</span>
                      <span className="border-l border-gray-400 pl-2">Revisão: 00</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-center font-bold text-sm mb-3">FORMULÁRIO DE PEDIDO DE LOCAÇÃO</h3>

                <p className="font-bold mb-0.5">1 - Identificação do Cliente</p>
                <table className="w-full border-collapse border border-black mb-3 text-[10px]">
                  <tbody>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50 w-[15%]">Razão Social</td>
                      <td className="border border-black p-1" colSpan={3}>{editingPedido.razaoSocial} {editingPedido.site ? `(${editingPedido.site})` : ""}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Endereço</td>
                      <td className="border border-black p-1">{editingPedido.endereco}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50 w-[15%]">Bairro</td>
                      <td className="border border-black p-1 w-[30%]">{editingPedido.bairro}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Cidade</td>
                      <td className="border border-black p-1">{editingPedido.cidade}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">Estado</td>
                      <td className="border border-black p-1">{editingPedido.estado}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">CEP</td>
                      <td className="border border-black p-1">{editingPedido.cep}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">CNPJ</td>
                      <td className="border border-black p-1">{editingPedido.cnpj}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Contato</td>
                      <td className="border border-black p-1">{editingPedido.solicitante}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">Código (ERP)</td>
                      <td className="border border-black p-1">{editingPedido.cliente}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Telefone</td>
                      <td className="border border-black p-1">{editingPedido.telefone}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">E-mail</td>
                      <td className="border border-black p-1 text-blue-600 underline">{editingPedido.email}</td>
                    </tr>
                  </tbody>
                </table>

                {/* 2 - TIPO DE MOVIMENTAÇÃO */}
                <p className="font-bold mb-0.5">2 - Tipo de Movimentação</p>
                <div className="flex items-center justify-between border border-black p-2 mb-3 text-[9px] uppercase">
                  <span className={editingPedido.tipo === "Inclusão" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Inclusão" ? "X" : " " } ) INCLUSÃO
                  </span>
                  <span className={editingPedido.tipo === "Inclusão Contrato Novo" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Inclusão Contrato Novo" ? "X" : " " } ) INCLUSÃO CONTRATO NOVO
                  </span>
                  <span className={editingPedido.tipo === "Inclusão Temporaria" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Inclusão Temporaria" ? "X" : " " } ) INCLUSÃO TEMPORÁRIA
                  </span>
                  <span className={editingPedido.tipo === "Troca" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Troca" ? "X" : " " } ) TROCA
                  </span>
                  <span className={editingPedido.tipo === "Devolução" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Devolução" ? "X" : " " } ) RETIRADA / DEVOLUÇÃO
                  </span>
                </div>

                <p className="font-bold mb-0.5">3 - Detalhamento dos Equipamentos que Entram</p>
                <table className="w-full border-collapse border border-black mb-3">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">PRODUTO / MODELO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.equipamentosEntram.map((eq, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{eq.codigo || "-"}</td>
                        <td className="border border-black p-1">{eq.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{eq.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 8 - editingPedido.equipamentosEntram.length) }).map((_, i) => (
                      <tr key={`blank-in-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <p className="font-bold mb-0.5">Acessórios a instalar</p>
                <table className="w-full border-collapse border border-black mb-3">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">ACESSÓRIO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.acessoriosInstalar.map((ac, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{ac.codigo || "-"}</td>
                        <td className="border border-black p-1">{ac.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{ac.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 3 - editingPedido.acessoriosInstalar.length) }).map((_, i) => (
                      <tr key={`blank-ac-in-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="font-bold mb-0.5">Equipamentos / Peças que Saem (Retirada)</p>
                <table className="w-full border-collapse border border-black mb-3">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">PRODUTO / MODELO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.equipamentosSaem.map((eq, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{eq.codigo || "-"}</td>
                        <td className="border border-black p-1">{eq.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{eq.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 4 - editingPedido.equipamentosSaem.length) }).map((_, i) => (
                      <tr key={`blank-out-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="font-bold mb-0.5">Acessórios a retirar</p>
                <table className="w-full border-collapse border border-black mb-1">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">ACESSÓRIO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.acessoriosRetirar.map((ac, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{ac.codigo || "-"}</td>
                        <td className="border border-black p-1">{ac.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{ac.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 2 - editingPedido.acessoriosRetirar.length) }).map((_, i) => (
                      <tr key={`blank-ac-out-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-[8px] text-gray-400 text-right border-t border-slate-200 pt-1">
                Continua no verso (Seção 4 - Condições Comercias e Faturamento)
              </div>
            </div>

            {/* --- PÁGINA 2: VERSO E FATURAMENTO --- */}
            <div className="page-break" />
            
            <div className="min-h-[297mm] flex flex-col justify-between" style={{ padding: '10mm 15mm' }}>
              <div>
                <p className="font-bold text-sm border-b border-black pb-1 mb-2">4 - Faturamento - Condições de Acordo Comercial</p>
                
                {/* 4.1 FRANQUIA MENSAL */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.1' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.1 - ( {editingPedido.faturamentoOpcao === '4.1' ? 'X' : ' ' } ) Em caso de Franquia Mensal Fixa:</p>
                  <table className="w-full border-collapse border border-black text-center text-[9px]">
                    <thead>
                      <tr className="bg-gray-100 font-bold">
                        <th className="border border-black p-1 text-left">Métrica Contratual</th>
                        <th className="border border-black p-1 w-1/4">Franquia Mono</th>
                        <th className="border border-black p-1 w-1/4">Franquia Color</th>
                        <th className="border border-black p-1 w-1/4">Total Geral</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-1 text-left font-semibold bg-gray-50">Franquia Mensal (Págs inclusas de direito)</td>
                        <td className="border border-black p-1 font-mono">{editingPedido.franqMonoPags || "-"}</td>
                        <td className="border border-black p-1 font-mono">{editingPedido.franqColorPags || "-"}</td>
                        <td className="border border-black p-1 font-mono">{editingPedido.franqTotalPags || "-"}</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-1 text-left font-semibold bg-gray-50">Valor Mensal Fixo da Cota (R$)</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqMonoValor || "-"}</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqColorValor || "-"}</td>
                        <td className="border border-black p-1 font-bold">R$ {editingPedido.franqTotalValor || "-"}</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-1 text-left font-semibold bg-gray-50">Valor do Excedente por Página Produzida (R$)</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqMonoExced || "-"}</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqColorExced || "-"}</td>
                        <td className="border border-black p-1 bg-gray-200"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* 4.2 LOCAÇÃO POR PÁGINA */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.2' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.2 - ( {editingPedido.faturamentoOpcao === '4.2' ? 'X' : ' ' } ) Em caso de Locação Direta por Página Produzida:</p>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono p-1">
                    <p>• Valor Página Monocromática: R$ {editingPedido.pagPaginaMono || "0,00"}</p>
                    <p>• Valor Página Colorida: R$ {editingPedido.pagPaginaColor || "0,00"}</p>
                  </div>
                </div>

                {/* 4.3 TAXA FIXA COMPATIVEL COM MÚLTIPLOS EQUIPAMENTOS */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.3' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.3 - ( {editingPedido.faturamentoOpcao === '4.3' ? 'X' : ' ' } ) Em caso de TAXA FIXA INDIVIDUAL:</p>
                  <table className="w-full border-collapse border border-black text-left text-[9px]">
                    <thead>
                      <tr className="bg-gray-100 font-bold">
                        <th className="border border-black p-1">Equipamento / Ativo Vinculado</th>
                        <th className="border border-black p-1 w-1/4">Valor da Taxa Fixa Mensal</th>
                        <th className="border border-black p-1 w-1/6 text-center">Qt Un.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {editingPedido.taxasFixas.map((taxa) => (
                        <tr key={taxa.id}>
                          <td className="border border-black p-1 font-semibold">Taxa Fixa {taxa.equipamento} Mensal</td>
                          <td className="border border-black p-1 font-mono">R$ {taxa.valor}</td>
                          <td className="border border-black p-1 font-mono text-center">{taxa.qtd} Un.</td>
                        </tr>
                      ))}
                      {Array.from({ length: Math.max(1, 2 - editingPedido.taxasFixas.length) }).map((_, i) => (
                        <tr key={`blank-taxa-${i}`}>
                          <td className="border border-black p-1 text-gray-400 italic">Taxa Fixa ________________________ Mensal</td>
                          <td className="border border-black p-1 font-mono">R$</td>
                          <td className="border border-black p-1 font-mono text-center">Un.</td>
                        </tr>
                      ))}
                      <tr>
                        <td className="border border-black p-1 bg-gray-50" colSpan={2}>Valor por página produzida monocromática acordada</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.taxaFixaPagMono}</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-1 bg-gray-50" colSpan={2}>Valor por página produzida colorida acordada</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.taxaFixaPagColor}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* 4.4 LOCAÇÃO SIMPLES */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.4' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.4 - ( {editingPedido.faturamentoOpcao === '4.4' ? 'X' : ' ' } ) Em caso de LOCAÇÃO SIMPLES (Sem fornecimento de insumos/suprimentos):</p>
                  <p className="text-[10px] font-mono p-1">Faturar o valor mensal fixo de: <span className="font-bold">R$ {editingPedido.locSimplesValor || "____________"}</span> &nbsp;&nbsp;&nbsp; ( Observação: {editingPedido.locSimplesObs || "_________________________"} )</p>
                </div>

                {/* 4.5 COMODATO */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.5' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.5 - ( {editingPedido.faturamentoOpcao === '4.5' ? 'X' : ' ' } ) Em caso de REGIME DE COMODATO TÉCNICO, faturar suprimentos abaixo:</p>
                  <table className="w-full border-collapse border border-black text-left text-[9px]">
                    <thead>
                      <tr className="bg-gray-100 font-bold">
                        <th className="border border-black p-1 w-[15%]">Modelo</th>
                        <th className="border border-black p-1 w-[15%]">Código</th>
                        <th className="border border-black p-1">Descrição do Suprimento</th>
                        <th className="border border-black p-1 w-[15%]">R$ Unitário</th>
                        <th className="border border-black p-1 w-[10%] text-center">Qt Mês</th>
                      </tr>
                    </thead>
                    <tbody>
                      {editingPedido.comodatoItens.map((item) => (
                        <tr key={item.id}>
                          <td className="border border-black p-1 font-mono">{item.modelo}</td>
                          <td className="border border-black p-1 font-mono">{item.codigo}</td>
                          <td className="border border-black p-1">{item.descricao}</td>
                          <td className="border border-black p-1 font-mono">R$ {item.unitario}</td>
                          <td className="border border-black p-1 font-mono text-center">{item.qtMes}</td>
                        </tr>
                      ))}
                      {Array.from({ length: Math.max(1, 2 - editingPedido.comodatoItens.length) }).map((_, i) => (
                        <tr key={`blank-comodato-${i}`} className="h-5">
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* INFO COMPLEMENTAR */}
                <div className="border-t border-black pt-2 mt-4 space-y-1 text-[9px]">
                  <div className="flex justify-between font-bold text-blue-900">
                    <span>VENDEDOR RESPONSÁVEL: {editingPedido.vendedor.toUpperCase()}</span>
                    <span>DATA DE EMISSÃO: {editingPedido.data}</span>
                  </div>
                  <p>• Condições de Pagamento: Mensal &nbsp;&nbsp;&nbsp;&nbsp;• Frete por conta: ( x ) MBM Soluções &nbsp;&nbsp;&nbsp;&nbsp;• Assistência técnica inclusa: ( x ) ON SITE Corporativo</p>
                  <p className="border border-black p-1.5 mt-2 bg-gray-50 font-mono text-[9px]"><span className="font-bold font-sans">Observações de Campo:</span> {editingPedido.observacao || "Nenhuma observação informada no sistema."}</p>
                </div>
              </div>

              {/* ASSINATURAS REPLICADAS DO DOC */}
              <div className="grid grid-cols-2 gap-x-12 gap-y-12 text-center mt-12 pt-8 pb-4">
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">Aprovação Comercial</p>
                </div>
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">Cliente – Carimbo e Assinatura – Declaro que aceito<br/>fornecimento dos serviços/produtos descritos acima.</p>
                </div>
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">Vendedor – MBM Prod. Escr. Informática Ltda.</p>
                </div>
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">TÉCNICO</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL DE IMPRESSÃO VISUAL (SOMENTE TELA - APARECE AO CLICAR EM VISUALIZAR) */}
      {showDocumentPreview && editingPedido && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center p-4 md:p-10 bg-zinc-900/90 backdrop-blur-sm overflow-y-auto print:hidden">
          
          <div className="fixed top-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-zinc-800 px-6 py-3 rounded-full shadow-2xl z-50 border border-zinc-700">
             <button onClick={() => setShowDocumentPreview(false)} className="text-zinc-400 hover:text-white text-sm font-medium">Voltar para Edição</button>
             <div className="w-px h-4 bg-zinc-600"></div>
             <button onClick={handlePrintDocument} className="flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-500 px-4 py-1.5 rounded-full text-sm font-medium shadow transition-colors">
               <Printer className="w-4 h-4" /> Imprimir / Salvar PDF (A4)
             </button>
          </div>

          {/* ESTE CONTAINER SERVE APENAS PARA VISUALIZAÇÃO PRÉVIA NO NAVEGADOR (PÁGINA DUPLA) */}
          <div className="flex flex-col gap-8 mt-12 mb-12 w-[210mm]">
            
            {/* PREVIEW PÁGINA 1 */}
            <div className="bg-white w-full h-[297mm] text-black font-sans shadow-2xl relative mx-auto text-[10px] leading-normal p-[10mm] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-blue-600 pb-2 mb-4">
                  <div className="w-1/4 text-center">
                    <h1 className="text-2xl font-black text-blue-800 tracking-tighter mb-1">MBM</h1>
                    <p className="text-[7px] text-red-600 font-bold uppercase">Solução em Impressão</p>
                  </div>
                  <div className="w-3/4 text-center border-l-2 border-blue-600 pl-4">
                    <h2 className="text-xs font-bold mb-2 tracking-wide">SISTEMA DE GESTÃO DE QUALIDADE ISO 9001:2008</h2>
                    <div className="flex justify-between text-[9px] text-gray-700 font-semibold px-2">
                      <span>Pedido Locação</span>
                      <span className="border-l border-gray-400 pl-2">Filial: {editingPedido.empresaContrato}</span>
                      <span className="border-l border-gray-400 pl-2">Formulário: 05</span>
                      <span className="border-l border-gray-400 pl-2">Revisão: 00</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-center font-bold text-sm mb-3">FORMULÁRIO DE PEDIDO DE LOCAÇÃO</h3>

                <p className="font-bold mb-0.5">1 - Identificação do Cliente</p>
                <table className="w-full border-collapse border border-black mb-3 text-[10px]">
                  <tbody>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50 w-[15%]">Razão Social</td>
                      <td className="border border-black p-1" colSpan={3}>{editingPedido.razaoSocial} {editingPedido.site ? `(${editingPedido.site})` : ""}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Endereço</td>
                      <td className="border border-black p-1">{editingPedido.endereco}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50 w-[15%]">Bairro</td>
                      <td className="border border-black p-1 w-[30%]">{editingPedido.bairro}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Cidade</td>
                      <td className="border border-black p-1">{editingPedido.cidade}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">Estado</td>
                      <td className="border border-black p-1">{editingPedido.estado}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">CEP</td>
                      <td className="border border-black p-1">{editingPedido.cep}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">CNPJ</td>
                      <td className="border border-black p-1">{editingPedido.cnpj}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Contato</td>
                      <td className="border border-black p-1">{editingPedido.solicitante}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">Código (ERP)</td>
                      <td className="border border-black p-1">{editingPedido.cliente}</td>
                    </tr>
                    <tr>
                      <td className="border border-black font-bold p-1 bg-gray-50">Telefone</td>
                      <td className="border border-black p-1">{editingPedido.telefone}</td>
                      <td className="border border-black font-bold p-1 bg-gray-50">E-mail</td>
                      <td className="border border-black p-1 text-blue-600 underline">{editingPedido.email}</td>
                    </tr>
                  </tbody>
                </table>

                {/* 2 - TIPO DE MOVIMENTAÇÃO */}
                <p className="font-bold mb-0.5">2 - Tipo de Movimentação</p>
                <div className="flex items-center justify-between border border-black p-2 mb-3 text-[9px] uppercase">
                  <span className={editingPedido.tipo === "Inclusão" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Inclusão" ? "X" : " " } ) INCLUSÃO
                  </span>
                  <span className={editingPedido.tipo === "Inclusão Contrato Novo" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Inclusão Contrato Novo" ? "X" : " " } ) INCLUSÃO CONTRATO NOVO
                  </span>
                  <span className={editingPedido.tipo === "Inclusão Temporaria" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Inclusão Temporaria" ? "X" : " " } ) INCLUSÃO TEMPORÁRIA
                  </span>
                  <span className={editingPedido.tipo === "Troca" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Troca" ? "X" : " " } ) TROCA
                  </span>
                  <span className={editingPedido.tipo === "Devolução" ? "font-bold text-black" : "text-gray-400"}>
                    ( {editingPedido.tipo === "Devolução" ? "X" : " " } ) RETIRADA / DEVOLUÇÃO
                  </span>
                </div>

                <p className="font-bold mb-0.5">3 - Detalhamento dos Equipamentos que Entram</p>
                <table className="w-full border-collapse border border-black mb-3">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">PRODUTO / MODELO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.equipamentosEntram.map((eq, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{eq.codigo || "-"}</td>
                        <td className="border border-black p-1">{eq.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{eq.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 8 - editingPedido.equipamentosEntram.length) }).map((_, i) => (
                      <tr key={`blank-in-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <p className="font-bold mb-0.5">Acessórios a instalar</p>
                <table className="w-full border-collapse border border-black mb-3">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">ACESSÓRIO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.acessoriosInstalar.map((ac, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{ac.codigo || "-"}</td>
                        <td className="border border-black p-1">{ac.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{ac.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 3 - editingPedido.acessoriosInstalar.length) }).map((_, i) => (
                      <tr key={`blank-ac-in-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="font-bold mb-0.5">Equipamentos / Peças que Saem (Retirada)</p>
                <table className="w-full border-collapse border border-black mb-3">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">PRODUTO / MODELO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.equipamentosSaem.map((eq, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{eq.codigo || "-"}</td>
                        <td className="border border-black p-1">{eq.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{eq.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 4 - editingPedido.equipamentosSaem.length) }).map((_, i) => (
                      <tr key={`blank-out-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="font-bold mb-0.5">Acessórios a retirar</p>
                <table className="w-full border-collapse border border-black mb-1">
                  <thead>
                    <tr className="bg-gray-50 text-[9px] font-bold">
                      <th className="border border-black p-1 text-left w-[15%]">Código</th>
                      <th className="border border-black p-1 text-left">ACESSÓRIO</th>
                      <th className="border border-black p-1 text-left w-[25%]">Série</th>
                    </tr>
                  </thead>
                  <tbody>
                    {editingPedido.acessoriosRetirar.map((ac, idx) => (
                      <tr key={idx} className="text-[10px]">
                        <td className="border border-black p-1 text-center font-mono">{ac.codigo || "-"}</td>
                        <td className="border border-black p-1">{ac.modelo}</td>
                        <td className="border border-black p-1 text-center font-mono">{ac.serie}</td>
                      </tr>
                    ))}
                    {Array.from({ length: Math.max(1, 2 - editingPedido.acessoriosRetirar.length) }).map((_, i) => (
                      <tr key={`blank-ac-out-${i}`} className="h-4">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-[8px] text-gray-400 text-right border-t border-slate-200 pt-1">
                Continua no verso (Seção 4 - Condições Comercias e Faturamento)
              </div>
            </div>

            {/* PREVIEW PÁGINA 2 */}
            <div className="bg-white w-full h-[297mm] text-black font-sans shadow-2xl relative mx-auto text-[10px] leading-normal p-[10mm] flex flex-col justify-between">
              <div>
                <p className="font-bold text-sm border-b border-black pb-1 mb-2">4 - Faturamento - Condições de Acordo Comercial</p>
                
                {/* 4.1 FRANQUIA MENSAL */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.1' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.1 - ( {editingPedido.faturamentoOpcao === '4.1' ? 'X' : ' ' } ) Em caso de Franquia Mensal Fixa:</p>
                  <table className="w-full border-collapse border border-black text-center text-[9px]">
                    <thead>
                      <tr className="bg-gray-100 font-bold">
                        <th className="border border-black p-1 text-left">Métrica Contratual</th>
                        <th className="border border-black p-1 w-1/4">Franquia Mono</th>
                        <th className="border border-black p-1 w-1/4">Franquia Color</th>
                        <th className="border border-black p-1 w-1/4">Total Geral</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-black p-1 text-left font-semibold bg-gray-50">Franquia Mensal (Págs inclusas de direito)</td>
                        <td className="border border-black p-1 font-mono">{editingPedido.franqMonoPags || "-"}</td>
                        <td className="border border-black p-1 font-mono">{editingPedido.franqColorPags || "-"}</td>
                        <td className="border border-black p-1 font-mono">{editingPedido.franqTotalPags || "-"}</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-1 text-left font-semibold bg-gray-50">Valor Mensal Fixo da Cota (R$)</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqMonoValor || "-"}</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqColorValor || "-"}</td>
                        <td className="border border-black p-1 font-bold">R$ {editingPedido.franqTotalValor || "-"}</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-1 text-left font-semibold bg-gray-50">Valor do Excedente por Página Produzida (R$)</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqMonoExced || "-"}</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.franqColorExced || "-"}</td>
                        <td className="border border-black p-1 bg-gray-200"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* 4.2 LOCAÇÃO POR PÁGINA */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.2' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.2 - ( {editingPedido.faturamentoOpcao === '4.2' ? 'X' : ' ' } ) Em caso de Locação Direta por Página Produzida:</p>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono p-1">
                    <p>• Valor Página Monocromática: R$ {editingPedido.pagPaginaMono || "0,00"}</p>
                    <p>• Valor Página Colorida: R$ {editingPedido.pagPaginaColor || "0,00"}</p>
                  </div>
                </div>

                {/* 4.3 TAXA FIXA COMPATIVEL COM MÚLTIPLOS EQUIPAMENTOS */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.3' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.3 - ( {editingPedido.faturamentoOpcao === '4.3' ? 'X' : ' ' } ) Em caso de TAXA FIXA INDIVIDUAL:</p>
                  <table className="w-full border-collapse border border-black text-left text-[9px]">
                    <thead>
                      <tr className="bg-gray-100 font-bold">
                        <th className="border border-black p-1">Equipamento / Ativo Vinculado</th>
                        <th className="border border-black p-1 w-1/4">Valor da Taxa Fixa Mensal</th>
                        <th className="border border-black p-1 w-1/6 text-center">Qt Un.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {editingPedido.taxasFixas.map((taxa) => (
                        <tr key={taxa.id}>
                          <td className="border border-black p-1 font-semibold">Taxa Fixa {taxa.equipamento} Mensal</td>
                          <td className="border border-black p-1 font-mono">R$ {taxa.valor}</td>
                          <td className="border border-black p-1 font-mono text-center">{taxa.qtd} Un.</td>
                        </tr>
                      ))}
                      {Array.from({ length: Math.max(1, 2 - editingPedido.taxasFixas.length) }).map((_, i) => (
                        <tr key={`blank-taxa-${i}`}>
                          <td className="border border-black p-1 text-gray-400 italic">Taxa Fixa ________________________ Mensal</td>
                          <td className="border border-black p-1 font-mono">R$</td>
                          <td className="border border-black p-1 font-mono text-center">Un.</td>
                        </tr>
                      ))}
                      <tr>
                        <td className="border border-black p-1 bg-gray-50" colSpan={2}>Valor por página produzida monocromática acordada</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.taxaFixaPagMono}</td>
                      </tr>
                      <tr>
                        <td className="border border-black p-1 bg-gray-50" colSpan={2}>Valor por página produzida colorida acordada</td>
                        <td className="border border-black p-1 font-mono">R$ {editingPedido.taxaFixaPagColor}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* 4.4 LOCAÇÃO SIMPLES */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.4' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.4 - ( {editingPedido.faturamentoOpcao === '4.4' ? 'X' : ' ' } ) Em caso de LOCAÇÃO SIMPLES (Sem fornecimento de insumos/suprimentos):</p>
                  <p className="text-[10px] font-mono p-1">Faturar o valor mensal fixo de: <span className="font-bold">R$ {editingPedido.locSimplesValor || "____________"}</span> &nbsp;&nbsp;&nbsp; ( Observação: {editingPedido.locSimplesObs || "_________________________"} )</p>
                </div>

                {/* 4.5 COMODATO */}
                <div className={`mb-4 p-2 rounded border ${editingPedido.faturamentoOpcao === '4.5' ? 'border-black bg-gray-50' : 'border-gray-200 opacity-40'}`}>
                  <p className="font-bold mb-1">4.5 - ( {editingPedido.faturamentoOpcao === '4.5' ? 'X' : ' ' } ) Em caso de REGIME DE COMODATO TÉCNICO, faturar suprimentos abaixo:</p>
                  <table className="w-full border-collapse border border-black text-left text-[9px]">
                    <thead>
                      <tr className="bg-gray-100 font-bold">
                        <th className="border border-black p-1 w-[15%]">Modelo</th>
                        <th className="border border-black p-1 w-[15%]">Código</th>
                        <th className="border border-black p-1">Descrição do Suprimento</th>
                        <th className="border border-black p-1 w-[15%]">R$ Unitário</th>
                        <th className="border border-black p-1 w-[10%] text-center">Qt Mês</th>
                      </tr>
                    </thead>
                    <tbody>
                      {editingPedido.comodatoItens.map((item) => (
                        <tr key={item.id}>
                          <td className="border border-black p-1 font-mono">{item.modelo}</td>
                          <td className="border border-black p-1 font-mono">{item.codigo}</td>
                          <td className="border border-black p-1">{item.descricao}</td>
                          <td className="border border-black p-1 font-mono">R$ {item.unitario}</td>
                          <td className="border border-black p-1 font-mono text-center">{item.qtMes}</td>
                        </tr>
                      ))}
                      {Array.from({ length: Math.max(1, 2 - editingPedido.comodatoItens.length) }).map((_, i) => (
                        <tr key={`blank-comodato-${i}`} className="h-5">
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                          <td className="border border-black p-1"></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* INFO COMPLEMENTAR */}
                <div className="border-t border-black pt-2 mt-4 space-y-1 text-[9px]">
                  <div className="flex justify-between font-bold text-blue-900">
                    <span>VENDEDOR RESPONSÁVEL: {editingPedido.vendedor.toUpperCase()}</span>
                    <span>DATA DE EMISSÃO: {editingPedido.data}</span>
                  </div>
                  <p>• Condições de Pagamento: Mensal &nbsp;&nbsp;&nbsp;&nbsp;• Frete por conta: ( x ) MBM Soluções &nbsp;&nbsp;&nbsp;&nbsp;• Assistência técnica inclusa: ( x ) ON SITE Corporativo</p>
                  <p className="border border-black p-1.5 mt-2 bg-gray-50 font-mono text-[9px]"><span className="font-bold font-sans">Observações de Campo:</span> {editingPedido.observacao || "Nenhuma observação informada no sistema."}</p>
                </div>
              </div>

              {/* ASSINATURAS REPLICADAS DO DOC */}
              <div className="grid grid-cols-2 gap-x-12 gap-y-12 text-center mt-12 pt-8 pb-4">
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">Aprovação Comercial</p>
                </div>
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">Cliente – Carimbo e Assinatura – Declaro que aceito<br/>fornecimento dos serviços/produtos descritos acima.</p>
                </div>
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">Vendedor – MBM Prod. Escr. Informática Ltda.</p>
                </div>
                <div>
                  <div className="border-t border-black w-full mb-1"></div>
                  <p className="text-[9px] uppercase font-bold text-gray-600">TÉCNICO</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// --- CARD DE LISTAGEM REUTILIZÁVEL ---
function CardListagem({ pedido, onClick }: { pedido: Pedido, onClick: () => void }) {
  return (
    <div onClick={onClick} className="bg-[#0A1526]/80 backdrop-blur-sm border border-slate-800 hover:border-[#38BDF8]/50 rounded-xl p-5 cursor-pointer transition-all hover:shadow-[0_4px_20px_rgba(2,132,199,0.15)] group relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800/60">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 tracking-wider">PEDIDO:</span>
            <span className="text-sm font-bold text-[#38BDF8]">{pedido.id}</span>
          </div>
          <span className="text-xs px-2 py-0.5 bg-slate-800 rounded text-slate-300 font-medium border border-slate-700">
            {pedido.empresaContrato}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-md border ${pedido.statusGeral === "Concluído" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : pedido.statusGeral === "Cancelado" || pedido.statusGeral === "Rejeitado" ? "bg-rose-500/10 border-rose-500/20 text-rose-400" : "bg-amber-500/10 border-amber-500/20 text-amber-400"}`}>
            {pedido.statusGeral}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 tracking-wider">DATA:</span>
          <span className="text-sm font-medium text-slate-300">{pedido.data}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1.5">
          <p className="text-sm truncate"><span className="text-slate-500">Razão social:</span> <span className="text-white font-medium">{pedido.razaoSocial || "-"}</span></p>
          <p className="text-sm"><span className="text-slate-500">Contrato:</span> <span className="text-slate-300">{pedido.contrato || "-"}</span></p>
          <p className="text-sm"><span className="text-slate-500">Cliente (ERP):</span> <span className="text-slate-300">{pedido.cliente || "-"}</span></p>
        </div>
        <div className="space-y-1.5 border-l border-slate-800/50 pl-6">
          <p className="text-sm"><span className="text-slate-500">Operação:</span> <span className="text-[#38BDF8] font-semibold">{pedido.tipo}</span></p>
          <p className="text-sm truncate"><span className="text-rose-400"><span className="text-slate-500">Saem:</span> {pedido.equipamentosSaem.length > 0 ? pedido.equipamentosSaem.map(e => `[${e.codigo || '-'}] ${e.modelo}`).join(', ') : "-"}</span></p>
          <p className="text-sm truncate"><span className="text-emerald-400"><span className="text-slate-500">Entram:</span> {pedido.equipamentosEntram.length > 0 ? pedido.equipamentosEntram.map(e => `[${e.codigo || '-'}] ${e.modelo}`).join(', ') : "-"}</span></p>
        </div>
        <div className="flex flex-col justify-center space-y-3 border-l border-slate-800/50 pl-6">
          <div>
            <p className="text-[10px] font-semibold text-slate-500 tracking-wider mb-1 uppercase">Status Atual Faturamento</p>
            <div className="flex items-center gap-1.5">
              <div className={`w-1.5 h-1.5 rounded-full ${pedido.statusSai !== "-" && pedido.statusSai !== "" ? "bg-rose-400" : "bg-slate-700"}`} />
              <span className="text-sm text-slate-300">{pedido.statusSai || "-"}</span>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-semibold text-slate-500 tracking-wider mb-1 uppercase">Status Logística / Emily</p>
            <div className="flex items-center gap-1.5">
              <div className={`w-1.5 h-1.5 rounded-full ${pedido.statusEntra !== "-" && pedido.statusEntra !== "" ? "bg-emerald-400" : "bg-slate-700"}`} />
              <span className="text-sm text-slate-300">{pedido.statusEntra || "-"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineStep({ title, description, status }: { title: string; description: string; status: "done" | "current" | "waiting" }) {
  return (
    <div className="relative">
      <div className="absolute -left-[25px] mt-0.5 flex items-center justify-center">
        {status === "done" && <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-[#050B14] shadow-[0_0_8px_#10b981]"><CheckCircle2 className="w-3 h-3 text-white fill-emerald-500" /></div>}
        {status === "current" && <div className="w-4 h-4 bg-[#38BDF8] rounded-full flex items-center justify-center text-white ring-4 ring-[#38BDF8]/20 animate-pulse"><div className="w-1.5 h-1.5 bg-[#050B14] rounded-full" /></div>}
        {status === "waiting" && <div className="w-3 h-3 bg-slate-800 rounded-full border border-slate-700" />}
      </div>
      <div className={`pl-2 ${status === "waiting" ? "opacity-40" : "opacity-100"}`}>
        <h4 className={`font-semibold text-sm ${status === "current" ? "text-[#38BDF8]" : status === "done" ? "text-slate-200" : "text-slate-500"}`}>{title}</h4>
        <p className="text-[11px] text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function DockItem({ icon: Icon, label, active, onClick, notificationCount }: { icon: ElementType, label: string, active: boolean, onClick: () => void, notificationCount?: number }) {
  return (
    <div className="relative group flex flex-col items-center">
      <button onClick={onClick} className={`relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 ease-out origin-bottom ${active ? 'bg-[#38BDF8]/20 text-[#38BDF8]' : 'text-slate-400 hover:text-white hover:bg-slate-800'} hover:scale-125 hover:-translate-y-2`}>
        <Icon className={`w-5 h-5 transition-transform duration-300 ${active ? 'scale-110' : ''}`} />
        {active && <span className="absolute -bottom-1 w-1 h-1 bg-[#38BDF8] rounded-full shadow-[0_0_8px_#38BDF8]"></span>}
        {notificationCount && notificationCount > 0 ? (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full border-2 border-[#0A1526] shadow-sm">{notificationCount}</span>
        ) : null}
      </button>
      <span className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg pointer-events-none whitespace-nowrap shadow-xl">{label}</span>
    </div>
  );
}