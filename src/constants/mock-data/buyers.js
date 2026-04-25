const buyers = Array.from({ length: 50 }, (_, index) => {
  const id = index + 1;
  const phone = `987650${String(id).padStart(4, "0")}`;
  const gstSuffix = String(id).padStart(2, "0");
  const panSuffix = String(id).padStart(4, "0");

  return {
    id: `BUY-${String(id).padStart(3, "0")}`,
    name: `Buyer ${id}`,
    address: `${id * 12} Market Road, Kolkata, West Bengal`,
    phone,
    gst: `19ABCDE${gstSuffix}F1Z${(id % 9) + 1}`,
    pan: `ABCDE${panSuffix}F`,
    email: `buyer${id}@example.com`,
    sundryDebtor: 5000 + id * 750,
  };
});

export default buyers;
