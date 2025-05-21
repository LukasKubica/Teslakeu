import React, { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LogOut,
  Home,
  Search,
  MoreVertical,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Trash,
  Filter,
  Download,
  Loader2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Reservation status types
type ReservationStatus = "confirmed" | "pending" | "completed" | "cancelled";

// Reservation interface
interface Reservation {
  id: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  dates: {
    pickupDate: string;
    pickupTime: string;
    returnDate: string;
    returnTime: string;
  };
  vehicle: {
    model: string;
  };
  payment: {
    amount: number;
    status: "paid" | "pending" | "refunded";
    method: string;
  };
  status: ReservationStatus;
  notes?: string;
  createdAt: string;
}

// Sample reservations data
const sampleReservations: Reservation[] = [
  {
    id: "R-2023-1001",
    customer: {
      firstName: "Martin",
      lastName: "Novák",
      email: "martin.novak@example.com",
      phone: "+421912345678",
    },
    dates: {
      pickupDate: "2023-11-15",
      pickupTime: "10:00",
      returnDate: "2023-11-16",
      returnTime: "18:00",
    },
    vehicle: {
      model: "Tesla Model 3 Performance",
    },
    payment: {
      amount: 200,
      status: "paid",
      method: "credit_card",
    },
    status: "completed",
    createdAt: "2023-11-10T08:45:00Z",
  },
  {
    id: "R-2023-1002",
    customer: {
      firstName: "Jana",
      lastName: "Kováčová",
      email: "jana.kovacova@example.com",
      phone: "+421923456789",
    },
    dates: {
      pickupDate: "2023-11-20",
      pickupTime: "09:00",
      returnDate: "2023-11-22",
      returnTime: "17:00",
    },
    vehicle: {
      model: "Tesla Model 3 Performance",
    },
    payment: {
      amount: 300,
      status: "paid",
      method: "bank_transfer",
    },
    status: "confirmed",
    notes: "Customer requested child seat",
    createdAt: "2023-11-15T14:30:00Z",
  },
  {
    id: "R-2023-1003",
    customer: {
      firstName: "Peter",
      lastName: "Horváth",
      email: "peter.horvath@example.com",
      phone: "+421934567890",
    },
    dates: {
      pickupDate: "2023-12-05",
      pickupTime: "11:00",
      returnDate: "2023-12-10",
      returnTime: "15:00",
    },
    vehicle: {
      model: "Tesla Model 3 Performance",
    },
    payment: {
      amount: 600,
      status: "pending",
      method: "pending",
    },
    status: "pending",
    createdAt: "2023-11-28T10:15:00Z",
  },
  {
    id: "R-2023-1004",
    customer: {
      firstName: "Anna",
      lastName: "Majeská",
      email: "anna.majeska@example.com",
      phone: "+421945678901",
    },
    dates: {
      pickupDate: "2023-12-15",
      pickupTime: "14:00",
      returnDate: "2023-12-16",
      returnTime: "12:00",
    },
    vehicle: {
      model: "Tesla Model 3 Performance",
    },
    payment: {
      amount: 200,
      status: "refunded",
      method: "credit_card",
    },
    status: "cancelled",
    notes: "Customer cancelled due to emergency",
    createdAt: "2023-12-01T09:20:00Z",
  },
  {
    id: "R-2023-1005",
    customer: {
      firstName: "Tomáš",
      lastName: "Kollár",
      email: "tomas.kollar@example.com",
      phone: "+421956789012",
    },
    dates: {
      pickupDate: "2023-12-24",
      pickupTime: "12:00",
      returnDate: "2023-12-26",
      returnTime: "12:00",
    },
    vehicle: {
      model: "Tesla Model 3 Performance",
    },
    payment: {
      amount: 300,
      status: "paid",
      method: "paypal",
    },
    status: "confirmed",
    createdAt: "2023-12-10T11:45:00Z",
  },
  {
    id: "R-2023-1006",
    customer: {
      firstName: "Lucia",
      lastName: "Tóthová",
      email: "lucia.tothova@example.com",
      phone: "+421967890123",
    },
    dates: {
      pickupDate: "2023-12-28",
      pickupTime: "10:00",
      returnDate: "2024-01-02",
      returnTime: "18:00",
    },
    vehicle: {
      model: "Tesla Model 3 Performance",
    },
    payment: {
      amount: 600,
      status: "paid",
      method: "credit_card",
    },
    status: "confirmed",
    notes: "New Year's booking - VIP customer",
    createdAt: "2023-12-15T13:30:00Z",
  },
];

// Generates a status badge with the right color
function StatusBadge({ status }: { status: ReservationStatus }) {
  const { t } = useLanguage();
  
  const getStatusConfig = (status: ReservationStatus) => {
    switch (status) {
      case "confirmed":
        return { 
          label: t("Potvrdené", "Confirmed"), 
          variant: "default" as const,
          icon: <CheckCircle className="h-3 w-3 mr-1" />
        };
      case "pending":
        return { 
          label: t("Čakajúce", "Pending"), 
          variant: "outline" as const,
          icon: <Clock className="h-3 w-3 mr-1" />
        };
      case "completed":
        return { 
          label: t("Dokončené", "Completed"), 
          variant: "secondary" as const,
          icon: <CheckCircle className="h-3 w-3 mr-1" />
        };
      case "cancelled":
        return { 
          label: t("Zrušené", "Cancelled"), 
          variant: "destructive" as const,
          icon: <XCircle className="h-3 w-3 mr-1" />
        };
      default:
        return { 
          label: status, 
          variant: "outline" as const,
          icon: <AlertCircle className="h-3 w-3 mr-1" />
        };
    }
  };
  
  const config = getStatusConfig(status);
  
  return (
    <Badge variant={config.variant} className="flex items-center">
      {config.icon}
      {config.label}
    </Badge>
  );
}

// Payment status badge
function PaymentBadge({ status }: { status: "paid" | "pending" | "refunded" }) {
  const { t } = useLanguage();
  
  const getStatusConfig = (status: "paid" | "pending" | "refunded") => {
    switch (status) {
      case "paid":
        return { 
          label: t("Zaplatené", "Paid"), 
          variant: "success" as const,
          icon: <CheckCircle className="h-3 w-3 mr-1" />
        };
      case "pending":
        return { 
          label: t("Čakajúce", "Pending"), 
          variant: "outline" as const,
          icon: <Clock className="h-3 w-3 mr-1" />
        };
      case "refunded":
        return { 
          label: t("Vrátené", "Refunded"), 
          variant: "secondary" as const,
          icon: <CheckCircle className="h-3 w-3 mr-1" />
        };
      default:
        return { 
          label: status, 
          variant: "outline" as const,
          icon: null
        };
    }
  };
  
  const config = getStatusConfig(status);
  
  return (
    <Badge variant={config.variant} className="flex items-center">
      {config.icon}
      {config.label}
    </Badge>
  );
}

// Main dashboard component
export default function AdminDashboard() {
  const [_, navigate] = useLocation();
  const { t } = useLanguage();
  const { toast } = useToast();
  const [reservations, setReservations] = useState<Reservation[]>(sampleReservations);
  const [filteredReservations, setFilteredReservations] = useState<Reservation[]>(sampleReservations);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ReservationStatus | "all">("all");
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Check if admin is authenticated
  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem("adminAuth") === "true";
    if (!isAuthenticated) {
      navigate("/admin");
    }
  }, [navigate]);
  
  // Handle logout
  const handleLogout = () => {
    sessionStorage.removeItem("adminAuth");
    navigate("/admin");
    toast({
      title: t("Odhlásenie úspešné", "Logout Successful"),
      description: t("Boli ste úspešne odhlásený", "You have been successfully logged out"),
    });
  };
  
  // Handle search
  useEffect(() => {
    let results = reservations;
    
    // Apply status filter
    if (statusFilter !== "all") {
      results = results.filter(reservation => reservation.status === statusFilter);
    }
    
    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter(reservation => 
        reservation.id.toLowerCase().includes(query) ||
        reservation.customer.firstName.toLowerCase().includes(query) ||
        reservation.customer.lastName.toLowerCase().includes(query) ||
        reservation.customer.email.toLowerCase().includes(query) ||
        reservation.customer.phone.toLowerCase().includes(query)
      );
    }
    
    setFilteredReservations(results);
  }, [reservations, searchQuery, statusFilter]);
  
  // View reservation details
  const viewReservation = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setIsDetailOpen(true);
  };
  
  // Delete reservation
  const deleteReservation = (id: string) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setReservations(prev => prev.filter(reservation => reservation.id !== id));
      toast({
        title: t("Rezervácia zmazaná", "Reservation Deleted"),
        description: t("Rezervácia bola úspešne odstránená", "The reservation has been successfully deleted"),
      });
      setIsLoading(false);
    }, 800);
  };
  
  // Update reservation status
  const updateReservationStatus = (id: string, newStatus: ReservationStatus) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setReservations(prev => 
        prev.map(reservation => 
          reservation.id === id 
            ? { ...reservation, status: newStatus } 
            : reservation
        )
      );
      
      toast({
        title: t("Stav aktualizovaný", "Status Updated"),
        description: t("Stav rezervácie bol úspešne aktualizovaný", "The reservation status has been successfully updated"),
      });
      
      setIsLoading(false);
    }, 800);
  };
  
  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };
  
  // Export reservations as CSV
  const exportReservations = () => {
    const headers = ["ID", "Customer", "Email", "Phone", "Pickup", "Return", "Status", "Payment", "Amount"];
    
    const csvRows = [
      headers.join(','),
      ...filteredReservations.map(r => [
        r.id,
        `${r.customer.firstName} ${r.customer.lastName}`,
        r.customer.email,
        r.customer.phone,
        `${r.dates.pickupDate} ${r.dates.pickupTime}`,
        `${r.dates.returnDate} ${r.dates.returnTime}`,
        r.status,
        r.payment.status,
        `€${r.payment.amount}`
      ].map(cell => `"${cell}"`).join(','))
    ];
    
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `reservations-export-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: t("Export úspešný", "Export Successful"),
      description: t("Rezervácie boli úspešne exportované", "Reservations have been successfully exported"),
    });
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              {t("TeslaK Admin Panel", "TeslaK Admin Panel")}
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.open('/', '_blank')}
              className="flex items-center"
            >
              <Home className="h-4 w-4 mr-2" />
              {t("Zobraziť stránku", "View Website")}
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLogout}
              className="flex items-center text-red-500 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              {t("Odhlásiť sa", "Logout")}
            </Button>
          </div>
        </div>
      </header>
      
      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h2 className="text-lg font-semibold">
              {t("Správa rezervácií", "Reservation Management")}
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Input
                  type="text"
                  placeholder={t("Hľadať rezerváciu...", "Search reservations...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-full pr-10"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
              
              {/* Status Filter */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center">
                    <Filter className="h-4 w-4 mr-2" />
                    {statusFilter === "all" 
                      ? t("Všetky stavy", "All Statuses") 
                      : <StatusBadge status={statusFilter} />}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t("Filtrovať podľa stavu", "Filter by Status")}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                    {t("Všetky", "All")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("pending")}>
                    <Clock className="h-4 w-4 mr-2 text-gray-500" />
                    {t("Čakajúce", "Pending")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("confirmed")}>
                    <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                    {t("Potvrdené", "Confirmed")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("completed")}>
                    <CheckCircle className="h-4 w-4 mr-2 text-blue-500" />
                    {t("Dokončené", "Completed")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter("cancelled")}>
                    <XCircle className="h-4 w-4 mr-2 text-red-500" />
                    {t("Zrušené", "Cancelled")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              {/* Export Button */}
              <Button 
                variant="outline" 
                className="flex items-center" 
                onClick={exportReservations}
              >
                <Download className="h-4 w-4 mr-2" />
                {t("Export", "Export")}
              </Button>
            </div>
          </div>
          
          {/* Reservations Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableCaption>
                {filteredReservations.length === 0 
                  ? t("Neboli nájdené žiadne rezervácie", "No reservations found") 
                  : t("Celkový počet", "Total") + ': ' + filteredReservations.length}
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("ID", "ID")}</TableHead>
                  <TableHead>{t("Zákazník", "Customer")}</TableHead>
                  <TableHead>{t("Vyzdvihnutie", "Pickup")}</TableHead>
                  <TableHead>{t("Vrátenie", "Return")}</TableHead>
                  <TableHead>{t("Stav", "Status")}</TableHead>
                  <TableHead>{t("Platba", "Payment")}</TableHead>
                  <TableHead className="text-right">{t("Akcie", "Actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReservations.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      {t("Neboli nájdené žiadne rezervácie", "No reservations found")}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredReservations.map((reservation) => (
                    <TableRow key={reservation.id}>
                      <TableCell className="font-medium">{reservation.id}</TableCell>
                      <TableCell>
                        <div className="font-medium">{reservation.customer.firstName} {reservation.customer.lastName}</div>
                        <div className="text-sm text-gray-500">{reservation.customer.email}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {formatDate(reservation.dates.pickupDate)}
                        </div>
                        <div className="text-sm text-gray-500">
                          {reservation.dates.pickupTime}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {formatDate(reservation.dates.returnDate)}
                        </div>
                        <div className="text-sm text-gray-500">
                          {reservation.dates.returnTime}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={reservation.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <PaymentBadge status={reservation.payment.status} />
                          <span className="text-sm font-medium">€{reservation.payment.amount}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">{t("Otvoriť menu", "Open menu")}</span>
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>{t("Akcie", "Actions")}</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => viewReservation(reservation)} className="flex items-center">
                              <Eye className="mr-2 h-4 w-4" />
                              {t("Zobraziť detaily", "View Details")}
                            </DropdownMenuItem>
                            
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel>{t("Zmeniť stav", "Change Status")}</DropdownMenuLabel>
                            
                            <DropdownMenuItem 
                              onClick={() => updateReservationStatus(reservation.id, "confirmed")}
                              disabled={reservation.status === "confirmed" || isLoading}
                              className="flex items-center"
                            >
                              <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                              {t("Označiť ako potvrdené", "Mark as Confirmed")}
                            </DropdownMenuItem>
                            
                            <DropdownMenuItem 
                              onClick={() => updateReservationStatus(reservation.id, "completed")}
                              disabled={reservation.status === "completed" || isLoading}
                              className="flex items-center"
                            >
                              <CheckCircle className="mr-2 h-4 w-4 text-blue-500" />
                              {t("Označiť ako dokončené", "Mark as Completed")}
                            </DropdownMenuItem>
                            
                            <DropdownMenuItem 
                              onClick={() => updateReservationStatus(reservation.id, "cancelled")}
                              disabled={reservation.status === "cancelled" || isLoading}
                              className="flex items-center text-red-500 focus:text-red-500"
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              {t("Označiť ako zrušené", "Mark as Cancelled")}
                            </DropdownMenuItem>
                            
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => deleteReservation(reservation.id)}
                              disabled={isLoading}
                              className="flex items-center text-red-600 focus:text-red-600"
                            >
                              <Trash className="mr-2 h-4 w-4" />
                              {t("Vymazať rezerváciu", "Delete Reservation")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </main>
      
      {/* Reservation Details Dialog */}
      {selectedReservation && (
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                <span>{t("Detail rezervácie", "Reservation Details")}</span>
                <StatusBadge status={selectedReservation.status} />
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Reservation ID and Date */}
              <div className="bg-gray-50 p-4 rounded-md flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{selectedReservation.id}</h3>
                  <p className="text-sm text-gray-500">
                    {t("Vytvorené", "Created")}: {new Date(selectedReservation.createdAt).toLocaleString()}
                  </p>
                </div>
                <PaymentBadge status={selectedReservation.payment.status} />
              </div>
              
              {/* Customer Info */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  {t("Informácie o zákazníkovi", "Customer Information")}
                </h3>
                <div className="bg-white border border-gray-200 rounded-md p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">{t("Meno", "Name")}</p>
                      <p className="font-medium">
                        {selectedReservation.customer.firstName} {selectedReservation.customer.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t("Email", "Email")}</p>
                      <p className="font-medium">{selectedReservation.customer.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t("Telefón", "Phone")}</p>
                      <p className="font-medium">{selectedReservation.customer.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Reservation Details */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">
                  {t("Detaily rezervácie", "Reservation Details")}
                </h3>
                <div className="bg-white border border-gray-200 rounded-md p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">{t("Model", "Model")}</p>
                      <p className="font-medium">{selectedReservation.vehicle.model}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t("Suma", "Amount")}</p>
                      <p className="font-medium">€{selectedReservation.payment.amount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t("Vyzdvihnutie", "Pickup")}</p>
                      <p className="font-medium">
                        {formatDate(selectedReservation.dates.pickupDate)}, {selectedReservation.dates.pickupTime}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t("Vrátenie", "Return")}</p>
                      <p className="font-medium">
                        {formatDate(selectedReservation.dates.returnDate)}, {selectedReservation.dates.returnTime}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Notes */}
              {selectedReservation.notes && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">{t("Poznámky", "Notes")}</h3>
                  <div className="bg-white border border-gray-200 rounded-md p-4">
                    <p>{selectedReservation.notes}</p>
                  </div>
                </div>
              )}
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
                {t("Zavrieť", "Close")}
              </Button>
              
              {/* Status Update Buttons */}
              <div className="flex space-x-2">
                {selectedReservation.status !== "confirmed" && (
                  <Button 
                    onClick={() => {
                      updateReservationStatus(selectedReservation.id, "confirmed");
                      setSelectedReservation({...selectedReservation, status: "confirmed"});
                    }}
                    variant="outline"
                    className="text-green-600 border-green-600 hover:bg-green-50"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {t("Potvrdiť", "Confirm")}
                  </Button>
                )}
                
                {selectedReservation.status !== "completed" && (
                  <Button 
                    onClick={() => {
                      updateReservationStatus(selectedReservation.id, "completed");
                      setSelectedReservation({...selectedReservation, status: "completed"});
                    }}
                    variant="outline"
                    className="text-blue-600 border-blue-600 hover:bg-blue-50"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {t("Dokončiť", "Complete")}
                  </Button>
                )}
                
                {selectedReservation.status !== "cancelled" && (
                  <Button 
                    onClick={() => {
                      updateReservationStatus(selectedReservation.id, "cancelled");
                      setSelectedReservation({...selectedReservation, status: "cancelled"});
                    }}
                    variant="outline"
                    className="text-red-600 border-red-600 hover:bg-red-50"
                  >
                    <XCircle className="mr-2 h-4 w-4" />
                    {t("Zrušiť", "Cancel")}
                  </Button>
                )}
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
      
      {/* Loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/5 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-md shadow-md flex items-center space-x-3">
            <Loader2 className="h-5 w-5 animate-spin text-black" />
            <p>{t("Načítavam...", "Loading...")}</p>
          </div>
        </div>
      )}
    </div>
  );
}