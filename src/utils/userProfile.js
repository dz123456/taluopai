const USER_PROFILE_KEY = 'tarot_user_profile';

// 获取用户信息
export const getUserProfile = () => {
  try {
    const data = localStorage.getItem(USER_PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to get user profile:', error);
    return null;
  }
};

// 保存用户信息
export const saveUserProfile = (profile) => {
  try {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Failed to save user profile:', error);
  }
};

// 删除用户信息
export const removeUserProfile = () => {
  try {
    localStorage.removeItem(USER_PROFILE_KEY);
  } catch (error) {
    console.error('Failed to remove user profile:', error);
  }
};

// 检查是否已设置用户信息
export const hasUserProfile = () => {
  const profile = getUserProfile();
  return !!(profile && profile.name && profile.birthday);
};
