import type {
  AppSettings as ApiAppSettings,
  BankAccount,
  Category,
  Product as ApiProduct,
  Story,
} from "@/types/api";
import type {
  AppSettings as UiAppSettings,
  BankAccountDetail,
  CategoryItem,
  Product as UiProduct,
  StoryHighlight,
} from "@/types/product";

export function toUiProduct(product: ApiProduct): UiProduct {
  return {
    id: product.id,
    name: product.name,
    mobileName: product.mobileName ?? undefined,
    category: product.category,
    price: product.price,
    priceLKR: product.priceLKR ?? product.price * 300,
    fabric: product.fabric,
    description: product.description,
    image1: product.image1,
    image2: product.image2,
    galleryImages: product.galleryImages,
    descriptionImages: product.descriptionImages,
    sizes: product.sizes,
    stockBySize: product.stockBySize,
  };
}

export function toUiCategory(category: Category): CategoryItem {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    tag: category.tag,
    subtitle: category.subtitle ?? "",
    image: category.image,
    featured: category.featured,
  };
}

export function toUiStory(story: Story): StoryHighlight {
  return {
    id: story.id,
    label: story.label,
    title: story.title,
    caption: story.caption ?? "",
    image: story.image,
    thumb: story.thumb,
    targetCategory: story.targetCategory,
  };
}

export function toUiBankAccount(account: BankAccount): BankAccountDetail {
  return {
    id: account.id,
    bankName: account.bankName,
    branch: account.branch,
    accountName: account.accountName,
    accountNumber: account.accountNumber,
    notes: account.notes ?? undefined,
    active: account.active,
  };
}

export function toUiAppSettings(settings: ApiAppSettings): UiAppSettings {
  return {
    christmasThemeEnabled: settings.christmasThemeEnabled,
    snowIntensity: settings.snowIntensity,
    showHolidayBanner: settings.showHolidayBanner,
    holidayBannerText: settings.holidayBannerText,
    enabledPaymentMethods: settings.enabledPaymentMethods,
    bankAccounts: settings.bankAccounts?.map(toUiBankAccount),
  };
}
