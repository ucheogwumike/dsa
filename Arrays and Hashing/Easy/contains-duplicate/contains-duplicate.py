class Solution(object):
    def containsDuplicate(self, nums):
        """
        :type nums: List[int]
        :rtype: bool
        """

        ship = {}
        for i,num in enumerate(nums):
            if num in ship:
                return True
            ship[num] = i
        return False

        