function Step1({ formData, updateFields, errors }) {
  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-blue-900 mb-2">Personal info</h2>
      <p className="text-gray-500 mb-8">Please provide your name, email address, and phone number.</p>

      <div className="flex flex-col gap-6">
        {/* Name Input */}
        <div className="flex flex-col gap-2 relative">
          <div className="flex justify-between">
            <label htmlFor="name" className="text-sm font-medium text-blue-900">Name</label>
            {errors.name && <span className="text-sm font-bold text-red-500">{errors.name}</span>}
          </div>
          <input
            type="text"
            id="name"
            placeholder="e.g. Stephen King"
            value={formData.name}
            onChange={(e) => updateFields({ name: e.target.value })}
            className={`border rounded-md p-3 font-medium text-blue-900 focus:outline-none focus:ring-1 transition-colors ${
              errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-600 focus:ring-blue-600'
            }`}
          />
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-2 relative">
          <div className="flex justify-between">
            <label htmlFor="email" className="text-sm font-medium text-blue-900">Email Address</label>
            {errors.email && <span className="text-sm font-bold text-red-500">{errors.email}</span>}
          </div>
          <input
            type="email"
            id="email"
            placeholder="e.g. stephenking@lorem.com"
            value={formData.email}
            onChange={(e) => updateFields({ email: e.target.value })}
            className={`border rounded-md p-3 font-medium text-blue-900 focus:outline-none focus:ring-1 transition-colors ${
              errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-600 focus:ring-blue-600'
            }`}
          />
        </div>

        {/* Phone Input */}
        <div className="flex flex-col gap-2 relative">
          <div className="flex justify-between">
            <label htmlFor="phone" className="text-sm font-medium text-blue-900">Phone Number</label>
            {errors.phone && <span className="text-sm font-bold text-red-500">{errors.phone}</span>}
          </div>
          <input
            type="tel"
            id="phone"
            placeholder="e.g. +1 234 567 890"
            value={formData.phone}
            onChange={(e) => updateFields({ phone: e.target.value })}
            className={`border rounded-md p-3 font-medium text-blue-900 focus:outline-none focus:ring-1 transition-colors ${
              errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-600 focus:ring-blue-600'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default Step1;