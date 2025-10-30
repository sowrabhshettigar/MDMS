import React, { useState } from 'react';

const Profile = () => {
  const [formData, setFormData] = useState({
    name: 'User name',
    email: 'user@gmail.com',
    mobile: '9809892782',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Profile data:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar and Header would be in their own components */}

      <div className="ml-64 pt-16">
        {' '}
        {/* Adjust margin based on sidebar width */}
        <div className="p-6">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
            <span>Dashboard</span>
            <span>&gt;</span>
            <span className="font-semibold text-gray-900">Profile & Settings</span>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex -mb-px">
                <button className="border-b-2 border-blue-600 py-4 px-6 text-blue-600 font-medium">Profile</button>
                <button className="border-b-2 border-transparent py-4 px-6 text-gray-500 hover:text-gray-700 font-medium">
                  Security
                </button>
                <button className="border-b-2 border-transparent py-4 px-6 text-gray-500 hover:text-gray-700 font-medium">
                  Notification
                </button>
              </nav>
            </div>

            {/* Profile Form */}
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Profile & Settings</h2>

              <form onSubmit={handleSubmit} className="max-w-2xl">
                {/* Name Field */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">- name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="User name"
                  />
                </div>

                {/* Email Field */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">- email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="user@gmail.com"
                  />
                </div>

                {/* Mobile Number Field */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">- mobile no.</label>
                  <div className="flex">
                    <div className="flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md bg-gray-50">
                      <span className="text-gray-600">91+</span>
                    </div>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="9809892782"
                    />
                  </div>
                </div>

                {/* Save Button */}
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                >
                  Save and continue
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
