import React from "react";

const Rewards = () => {
  return (
    <section className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-black mb-8">
        Rewards
      </h1>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white border border-yellow-400 rounded-2xl p-6 shadow-sm">
          <p className="text-sm uppercase font-semibold text-gray-500">
            Total Points
          </p>
          <h2 className="text-5xl font-extrabold text-black mt-4">
            120
          </h2>
        </div>

        <div className="bg-black rounded-2xl p-6 shadow-sm">
          <p className="text-sm uppercase font-semibold text-yellow-400">
            Reward Level
          </p>
          <h2 className="text-4xl font-extrabold text-white mt-4">
            Gold
          </h2>
        </div>

        <div className="bg-white border border-black rounded-2xl p-6 shadow-sm">
          <p className="text-sm uppercase font-semibold text-gray-500">
            Redeemed
          </p>
          <h2 className="text-5xl font-extrabold text-black mt-4">
            5
          </h2>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-6 mb-10 shadow-sm">
        <div className="flex justify-between mb-3">
          <span className="font-semibold text-black">
            Progress to Next Reward
          </span>
          <span className="font-semibold text-black">
            80 / 100
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-yellow-400 h-4 rounded-full w-[80%]" />
        </div>
      </div>

      {/* Rewards Grid */}
      <h2 className="text-2xl font-bold text-black mb-6">
        Redeem Rewards
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "10% Discount", points: 50 },
          { title: "Free Product", points: 100 },
          { title: "VIP Access", points: 150 },
        ].map((reward, index) => (
          <div
            key={index}
            className="bg-white border border-yellow-300 rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold text-black mb-2">
              {reward.title}
            </h3>

            <p className="text-gray-500 mb-4">
              {reward.points} points required
            </p>

            <button className="w-full bg-yellow-400 text-black font-semibold py-2 rounded-xl hover:bg-yellow-500 transition">
              Redeem
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rewards;
