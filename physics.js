const GRAVITY = 9.8; // m/s^2

class PhysicsEngine {
  static get T() { return Math.PI * 2; }

  // 1. Simple Pendulum
  static pendulumPeriod(length, gravity = GRAVITY) {
    if (length <= 0 || gravity <= 0) return 0;
    return this.T * Math.sqrt(length / gravity);
  }

  static pendulumGravity(length, period) {
    if (period <= 0) return 0;
    return (4 * Math.PI * Math.PI * length) / (period * period);
  }

  // 2. Projectile Motion
  static projectileRange(v, angleDeg, gravity = GRAVITY) {
    const angleRad = (angleDeg * Math.PI) / 180;
    return (v * v * Math.sin(2 * angleRad)) / gravity;
  }

  static projectileMaxHeight(v, angleDeg, gravity = GRAVITY) {
    const angleRad = (angleDeg * Math.PI) / 180;
    const sinA = Math.sin(angleRad);
    return (v * v * sinA * sinA) / (2 * gravity);
  }

  static projectileTimeOfFlight(v, angleDeg, gravity = GRAVITY) {
    const angleRad = (angleDeg * Math.PI) / 180;
    return (2 * v * Math.sin(angleRad)) / gravity;
  }

  // 3. Vernier Caliper
  static vernierReading(msr, vsd, leastCount, zeroError = 0) {
    return msr + (vsd * leastCount) - zeroError;
  }

  // 4. Screw Gauge
  static screwGaugeReading(psr, hsr, leastCount, zeroError = 0) {
    return psr + (hsr * leastCount) - zeroError;
  }

  // 5. Meter Bridge
  static meterBridgeResistance(knownR, balanceLength) {
    if (balanceLength <= 0 || balanceLength >= 100) return 0;
    return (knownR * balanceLength) / (100 - balanceLength);
  }

  // Error Analysis
  static percentageError(measured, theoretical) {
    if (theoretical === 0) return 0;
    return Math.abs((measured - theoretical) / theoretical) * 100;
  }

  static meanValue(values) {
    if (!values || values.length === 0) return 0;
    return values.reduce((a, b) => a + b, 0) / values.length;
  }

  static standardDeviation(values) {
    if (!values || values.length === 0) return 0;
    const mean = this.meanValue(values);
    const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / values.length;
    return Math.sqrt(variance);
  }

  // Format Helpers
  static formatNumber(num, decimals = 2) {
    return Number(num.toFixed(decimals));
  }
}
