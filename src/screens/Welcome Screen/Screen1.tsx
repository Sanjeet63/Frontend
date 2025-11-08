import React from 'react';
import OnboardingTemplate from '../../components/Onboarding/OnboardingTemplate';

const Onboarding1 = ({ navigation }: any) => {
  return (
    <OnboardingTemplate
      imageSource={require('../../../assets/Starter1.png')}
      title={"Let’s Find Your Sweet\n& Dream Place"}
      subtitle={"Explore cozy homes and hidden gems across\nthe country."}
      activeIndex={0}
      totalSteps={3}
      buttonText={"Let’s Go"}
      onNext={() => navigation.navigate('Onboarding2')}
    />
  );
};

export default Onboarding1;
