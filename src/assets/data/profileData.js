
const profileData = {
  id: "customer-001",
  name: "Ananya Sharma",
  image: "https://i.pravatar.cc/300?img=47",
  email: "xyz@email.com",
  phone: "+91 98765 43210",
  

  address: {
    house: "House No. 12",
    area: "Patia",
    city: "Bhubaneswar",
    state: "Odisha",
    pincode: "751024",
  },

  subscription: {
    planName: "Weekly Plan",
    planType: "week",
    price: 899,
    totalMeals: 21,
    mealType: "All Meals",
    status: "Active",
      startDate: "2026-11-01",
  endDate: "2026-12-31", 
  },
  payments: [
  {
    id: "payment-1",
    planName: "Weekly Plan",
    amount: 899,
    date: "2026-11-30",
    status: "Paid",
    transactionId: "TXN123456",
  },
],
};

export default profileData;
