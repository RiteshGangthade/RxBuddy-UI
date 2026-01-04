export interface LoyaltyCard {
  id: number;
  cardNumber: string;
  customerId: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  cardType: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'EXPIRED' | 'CANCELLED';
  currentPoints: number;
  lifetimePoints: number;
  redeemedPoints: number;
  referralEarnings: number;
  isActive: boolean;
  enrolledAt: string;
  expiryDate?: string;
  lastTransactionAt?: string;
  referrerCardId?: number;
  referrerCardNumber?: string;
  referrerName?: string;
  referralCount: number;
}

export interface CreateCardRequest {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  cardType?: string;
  referrerCardNumber?: string;
}

export interface PointTransaction {
  id: number;
  transactionType: 'EARNED' | 'REDEEMED' | 'REFERRAL_EARNED' | 'BONUS' | 'REFERRAL_BONUS' | 'ADJUSTMENT_CREDIT' | 'EXPIRED' | 'ADJUSTED';
  points: number;
  balanceAfter: number;
  referenceType?: string;
  referenceId?: number;
  billAmount?: number;
  categoryName?: string;
  pointPercentage?: number;
  description?: string;
  transactionDate: string;
  createdAt: string;
}

export interface CardConfiguration {
  tenantId: number;
  isEnabled: boolean;
  pointsPerRupee: number;
  pointValueInRupees: number;
  minRedemptionPoints: number;
  maxRedemptionPercentage: number;
  pointsExpiryMonths: number;
  referralBonusPoints: number;
  referrerBonusPoints: number;
  referralBonusPercentage: number;
  referralEnabled: boolean;
  categoryPointConfigs: CategoryPointConfig[];
  categoryDiscounts: CategoryDiscount[];
}

export interface CategoryPointConfig {
  id?: number;
  categoryId: number;
  categoryName: string;
  pointPercentage: number;
  isActive: boolean;
}

export interface CategoryDiscount {
  id?: number;
  categoryId: number;
  categoryName: string;
  discountPercentage: number;
  isActive: boolean;
}

export interface CardState {
  cards: LoyaltyCard[];
  selectedCard: LoyaltyCard | null;
  transactions: PointTransaction[];
  configuration: CardConfiguration | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
}
