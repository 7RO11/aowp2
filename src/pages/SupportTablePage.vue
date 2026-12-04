<script setup>
import NavBar from '@/components/NavBar.vue'
</script>
<!-- to do
 add styling to table
 add symbiant tables -->
<template>
  <NavBar />
  <p>This page contains tables with each profession's fixed ability for each weapon type.</p>
  <p>
    Skill Factor is a multiplier used when calculating how much IP it costs to increase a skill on
    your characer. It has a range between 1 and 4. Lower is better
  </p>
  <p>
    Major lines are those that can increase a skill by at least 70. Minor lines increase the skill
    by less than 70. In the case of perks, lines that use the skill as an attack skill but do not
    increase it are minor.
  </p>
  <h3>Adventurer Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>1</td>
        <td>1 major</td>
        <td>2 major, 1 minor</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>2.8</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>1.6</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>1.8</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>1.6</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>1</td>
        <td>1 major</td>
        <td>1 major, 1 minor</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>1.7</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>2.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped></style>
