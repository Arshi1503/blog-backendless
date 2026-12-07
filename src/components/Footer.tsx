function Footer() {
  return (
    <div className="flex justify-between container mx-auto items-center p-4 border border-black rounded-xl mb-4">
      <p className="font-bold">BlogHub</p>

      <div className="flex items-center gap-6">
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
      </div>
    </div>
  );
}

export default Footer;