const User = require('../models/User');

const proficiencyScore = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };

exports.findMatchingCandidates = async (project, limit = 10) => {
  const users = await User.find({
    _id: { $nin: [...project.members, project.host] },
    'profile.availability': { $in: ['Available', 'Limited'] }
  }).populate('activeProjects');

  const candidates = users.map(user => {
    let skillScore = 0;
    let matchedSkills = 0;

    project.requiredSkills.forEach(reqSkill => {
      const userSkill = user.profile.skills.find(s => 
        s.name.toLowerCase() === reqSkill.skill.toLowerCase()
      );
      
      if (userSkill) {
        const reqLevel = proficiencyScore[reqSkill.minProficiency];
        const userLevel = proficiencyScore[userSkill.proficiency];
        
        if (userLevel >= reqLevel) {
          matchedSkills++;
          skillScore += userLevel;
        }
      }
    });

    const skillMatchRatio = project.requiredSkills.length > 0 
      ? matchedSkills / project.requiredSkills.length 
      : 0;

    const experienceScore = user.profile.workExperience?.length || 0;
    const activeProjectCount = user.activeProjects.length;
    const workloadPenalty = activeProjectCount * 0.2;
    const fairnessPenalty = user.selectionFrequency * 0.1;

    const totalScore = (skillScore * 2) + 
                       (skillMatchRatio * 10) + 
                       experienceScore - 
                       workloadPenalty - 
                       fairnessPenalty;

    return {
      user: user._id,
      username: user.username,
      profile: user.profile,
      score: totalScore,
      skillMatchRatio,
      activeProjectCount,
      selectionFrequency: user.selectionFrequency
    };
  });

  return candidates
    .filter(c => c.skillMatchRatio > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};
