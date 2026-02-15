
export type Category = 'Appetizers' | 'Main Course' | 'Desserts' | 'Beverages';

export type Status = 'In Stock' | 'Out of Stock';

export type Screen = 'Dashboard' | 'Menu Management' | 'Orders' | 'Analytics' | 'Settings';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  status: Status;
  image: string;
  dietaryTags: string[];
  lastUpdated: string;
  availability: boolean;
}

export type ModalType = 'edit' | 'bulkPrice' | 'bulkAvailability' | 'restock' | null;
