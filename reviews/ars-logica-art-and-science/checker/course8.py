"""Read course8.js output and check XXIII/XXIV with eight.py.

All rules read the *displayed prompt*, without using the course answer
or explanation to infer the intended form. Static deck items other than
the numerical spot checks are reviewed as prose, not decided by a parser.
"""
import json
import re
import sys
from collections import Counter, defaultdict
from eight import (classify, supposition, compound, categorical, descent,
                   exponents, contradictory, conditions, modal_checks, corner,
                   modal, square, compounds, VOWEL, STATES)

seen = Counter()
unique = defaultdict(set)
examples = defaultdict(set)
errors = []


def form(p):
    if p.startswith('No '):
        return 'E'
    if p.startswith('Some '):
        return 'O' if ' is not ' in p else 'I'
    if p.startswith('A dog '):
        return 'I'
    if ' is not ' in p:
        return 'E'  # singular negative in the exercise
    return 'A'


def mode(p, level):
    word = re.search(r'<strong>(.*?)</strong>', p).group(1)
    t = re.sub(r'</?strong>', '', p)
    if re.search(r' letters| syllable|rhyme for|begins with| is (a |an )(noun|pronoun|verb|adjective|adverb|preposition|conjunction)$', t):
        if ' letters' in t:
            assert 'has ' + 'zero one two three four five six seven eight nine ten'.split()[len(word)] + ' letters' in t
        x = supposition('grammar')
    elif re.search(r' species| genus|said of many|division of', t):
        x = supposition('predicability')
    elif word.lower() in {'the crown', 'the lion of judah', 'the white house', 'the pen', 'the bench',
                          'tiger', 'lion', 'ass', 'fox', 'vulture', 'rock', 'angel'} and not t.startswith(('No ', 'Every ', 'Some ')):
        x = supposition('figure')
    elif 'need' in t:
        x = supposition('need unspecified')
    elif word in ('The apostles','The Romans','The stones','The twelve tribes'):
        x = supposition('joint')
    elif t.startswith(('Every ', 'Some ', 'A dog ', 'No ')) or t == 'Man is mortal':
        x = supposition(form(t), int(not p.startswith('<strong>')))
    else:
        x = supposition('proper name')
    if level == 1 and x not in ('material', 'simple', 'improper'):
        return 'personal'
    return x


def existential(p):
    sentence = p.split('“')[1].split('”')[0]
    nature = sentence.startswith(('Every circle ','Every triangle ', 'Every square ', 'Every eclipse ',
                                  'Every rainbow ', 'Every even number '))
    extent = {0} if nature else set()
    t = categorical(form(sentence), extent, {0})
    assert t == descent(form(sentence), extent, {0})
    if nature:
        assert t
        return 'True, since the predicate'
    return 'True, since a negative' if t else 'False, since its subject'


def fault(option):
    """Check changed referent or illicit descent, not change of distribution as such."""
    major, minor, conclusion = option.split('; ')
    if major.startswith(('The apostles ', 'The Romans ', 'Workmen ', 'The Lion of Judah')):
        return True
    if 'syllable' in major or 'letters' in major:
        return True  # word -> thing
    if any(x in major for x in ('is a species','is a genus','is said of many')):
        return not minor.startswith('every species')  # nature -> individuals
    return False


def kind(p):
    if p.startswith('If '):
        return classify('if')
    if p.startswith(('No man can', 'The road cannot', 'No one can', 'It is not true both')):
        return classify('not both')
    if p.startswith('Either'):
        return classify('but not both' if 'but not both' in p else 'or')
    if p.startswith('Only') or ' alone ' in p:
        return classify('only')
    if ' except ' in p:
        return classify('except')
    if ', as ' in p:
        return classify('as')
    if ' because ' in p:
        return classify('because')
    if ' and ' not in p:
        return 'simple'
    joint = p.startswith(('Two and three', 'Peter and Paul', 'Rome and Carthage', 'The bricks',
                          'Oil and water', 'The water and the wine', 'James and his brother', 'Athens and Sparta'))
    return classify('and', shared=joint)


# Classroom stipulations. Swims is tested independently below by admitting
# a second assignment for the same population.
birds = set('goose duck hen'.split())
features = {
    'has four legs': set('cat cow dog horse'.split()),
    'has two legs': birds, 'has feathers': birds, 'lays eggs': birds,
    'has a mane': {'horse'}, 'has fur': {'cat','dog'}, 'swims': {'goose','duck'},
    'has horns': {'cow'}, 'chews the cud': {'cow'}, 'barks': {'dog'},
    'purrs': {'cat'}, 'neighs': {'horse'}
}


def yard(p, ident):
    start, question = p.split('“')
    animals = set(re.findall(r'\ba (\w+)',start))
    assert len(animals) == 4
    qtype = 'exclusive' if question.startswith('Only') else 'exceptive'
    who, attr = question.split('Only the ' if qtype=='exclusive' else 'except the ')[-1].split('”')[0].split(' ',1)
    extent = features[attr]
    result = exponents(qtype, animals, extent, who)
    if ident.startswith('cYard.'):
        seen[qtype] += 1
        if attr == 'swims':
            for alt in (extent | {'dog'}, extent | {'horse'}, extent | {'dog', 'horse'}):
                if all(result) != all(exponents(qtype, animals, alt, who)):
                    examples['swim_flip'].add(ident)
                    if alt == extent | {'dog'}:
                        examples['dog_swims'].add(ident)
    if all(result):
        return 'True, since it has the feature and' if qtype == 'exclusive' else 'True, since the others'
    assert sum(not a for a in result) == 1
    if qtype=='exclusive':
        return 'False, since it does not' if not result[0] else 'False, since something else'
    return ['False, since one of', 'False, since the one excepted is not', 'False, since the one excepted has'][result.index(False)]


false_facts = ('madrid','nine','the sun rises in the west','a square has five sides','snow','spiders',
               'cicero','lead','eleven','the thames','horses','a circle')
true_facts = ('rome','paris','the sun rises in the east','a triangle','seven','whales','bees','euclid',
              'virgil','ten','the moon','oaks','ice','a square has four sides')


def facts(p):
    s=p.lower().removeprefix('either ').removeprefix('it is not true both that ').removesuffix(', but not both')
    return re.split(r',? and (?:that )?|,? or ',s)


def fact(t):
    assert t.startswith(false_facts) != t.startswith(true_facts), t
    return t.startswith(true_facts)


def truth(p, why):
    t = p.split('“')[1].split('.”')[0]
    a,b = map(fact, facts(t))
    op = kind(t)
    yes = compound(op, a,b)
    assert re.findall('” is (true|false)',why) == [str(a).lower(),str(b).lower()]
    if yes:
        return {'strict':'True, since exactly','broad':'True, since at least',
                'copulative':'True, since each','conjunctive':'True, since the parts are not'}[op]
    if a and b:
        return 'False, since both of its parts are true'
    if a or b:
        return 'False, since one of its parts'
    return 'False, since both of its parts are false'


def stripped(t):
    # Compare both sides of a singular or generic clause, treating a generic
    # predicate negation provisionally as a whole-clause denial.
    s=t.lower().replace('it was never sent','it was not sent')
    s=re.sub(' do(es)? not | did not | not ', ' ', s)
    s=re.sub(r'\b(rise|breathe|make|grow|float|shine|have|flow)s?\b',lambda m:m[1],s)
    return s.replace(' write ',' wrote ').replace(' has ',' have ')


def contrary_pair(p, op, option):
    target=contradictory(op)
    if target=='deny sequence':
        return option == 'It is not the case that if '+p[3:]
    sep = ', or ' if target=='broad' else ', and '
    if sep not in option:
        return False
    parts = facts(p)
    opts = option.split(sep)
    return len(parts)==2 and all(stripped(a)==stripped(b) and
        bool(re.search(r' (?:not|never) ',a)) != bool(re.search(r' (?:not|never) ',b))
        for a,b in zip(parts,opts))


def expect(ident, d, instr, p, opts, why):
    if instr.startswith('What supposition'):
        target = mode(p,d)
        return [o.split(',')[0].lower()==target for o in opts]
    if instr.startswith('Which argument'):
        return [fault(o) for o in opts]
    if instr.startswith('Is the proposition'):
        prefix=existential(p)
    elif instr.startswith('Is this proposition'):
        prefix=truth(p,why)
    elif instr.startswith(('Is this exclusive','Is this exceptive')):
        prefix=yard(p,ident)
    else:
        op = kind(p)
        if instr.startswith('What kind'):
            prefix = 'Disjunctive' if op == 'broad' else op.title()
        elif instr.startswith('Into what'):
            prefix={'exclusive':'That the subject has it', 'exceptive':'That the rest',
                    'reduplicative':'That the subject has the feature', 'simple':'Into nothing'}[op]
            if op=='exceptive' and ident.startswith('c'):
                examples['E15'].add(p)
        elif instr.startswith('Which is its contradictory'):
            if ident.startswith(('cAndContra','cOrContra')) and any(generic(t) for t in facts(p)):
                examples['generic'].add(p)
            # Under the rule for indefinite propositions in contingent
            # matter, 'bees make honey' and 'bees do not make honey' have forms
            # I and O. Their truth may coincide, unlike I and E.
            if 'bees make honey' in p.lower():
                bees, makers = {0,1}, {0}
                pos,neg,denial=[categorical(f,bees,makers) for f in 'IOE']
                assert pos and neg and not denial
                peer, = (fact(t) for t in facts(p) if not t.startswith('bees'))
                actual=compound(op,pos,peer)
                keyed=compound(contradictory(op),neg,not peer)
                corrected=compound(contradictory(op),denial,not peer)
                assert actual != corrected
                if ident.startswith('live'):
                    examples['sample with indefinite I/O'].add(ident)
                else:
                    examples['indefinite I/O'].add(p)
                    if actual==keyed:
                        examples['original and key both true'].add(p)
                    assert 'bees do not make honey' in opts[[contrary_pair(p,op,o) for o in opts].index(True)].lower()
            return [contrary_pair(p,op,o) for o in opts]
        elif instr.startswith('When is'):
            prefix={'copulative':'Only when each', 'causal':'When both parts are true and',
                    'broad':'When at least', 'conditional':'When the second',
                    'conjunctive':'When its two parts'}[op]
            if op in ('causal','copulative') and ident.startswith('cRule'):
                other='causal' if op=='copulative' else 'copulative'
                assert not conditions(op,other)['equivalent']
                examples['E07'].add(p)
        else:
            raise ValueError(instr)
    return [o.startswith(prefix) for o in opts]


def generic(t):
    return t.startswith(('a triangle ', 'a square ', 'a circle ', 'spiders ', 'whales ', 'bees ', 'oaks ', 'horses '))


def static(row):
    tag, deck, number, k, answer = row
    seen[tag] += 1
    key=(deck.removeprefix('adv-'), number, k)
    # Numerical spot checks of selected review answers. The remaining static
    # questions and explanations were compared by reading the text.
    if tag!='review':
        return
    expected={
        ('supp',4,1):supposition('demonstrative').title(),
        ('supp',5,1):'“Every trout is this fish or' if supposition('A',1)=='merely confused' else '?',
        ('supp',5,3):'Every robin' if supposition('A',1)=='merely confused' else '?',
        ('supp',6,1):'Both '+supposition('I') if supposition('I')==supposition('I',1) else '?',
        ('supp',7,2):'False' if not categorical('I',set(),{1}) else '?',
        ('opp',1,1):'“Every apple is ripe” and “Some apple is not ripe”',
        ('opp',5,2):'Some non-magnet is not a non-metal',
        ('opp',6,3):'It is false' if not categorical('A',set(),{1}) else '?',
        ('modp',2,1):'It is not possible' if corner('possible','I')=='impossible' else '?',
        ('modp',3,3):'It is not possible that every task',
        ('modp',4,1):next(v for v,x in VOWEL.items() if x==(False,True)),
        ('modp',4,2):'Taken strictly' if corner('contingent','U',strict=True)!='necessary' else '?',
        ('modp',4,3):'It is not possible' if corner('possible','I')==corner('impossible') else '?',
        ('modp',6,1):'No' if not modal('contingent',STATES[2],strict=True) else '?',
        ('comp',3,1):'The whole is true' if all(compound('broad',True,t) for t in [True,False]) else '?',
        ('comp',4,1):'True' if compound('conditional',False,False,follows=True) else '?',
        ('comp',5,1):'No' if not compound('causal',True,True,cause=False) else '?',
        ('comp',6,1):'Some guard is not armed or not trained' if contradictory('copulative')=='broad' else '?',
        ('comp',6,2):'It was sent neither' if contradictory('broad')=='copulative' else '?',
    }
    if key in expected:
        seen['static spot checks']+=1
        assert answer.startswith(expected[key]), (key,answer)


if __name__ == '__main__':
    square()
    modal_checks()
    compounds()
    for row in map(json.loads, sys.stdin):
        if row[0] in ('study','review'):
            static(row)
            continue
        ident,d,instr,p,opts,key,why=row
        origin='live' if ident.startswith('live') else 'directed'
        seen[origin]+=1
        family=ident.split('.')[0]
        unique[family].add(p)
        if instr.startswith('Which argument'):
            unique['bad arguments'].add(opts[key])
            unique['valid arguments'].update(o for j,o in enumerate(opts) if j!=key)
        flags=expect(ident,d,instr,p,opts,why)
        if flags != [i==key for i in range(4)]:
            errors.append(ident)
            if len(errors)<=8:
                print('DIFF',ident,p,opts,key,flags)
    print('totals',dict(seen))
    print('distinct per family',{k:len(v) for k,v in unique.items()})
    print('limits and wording checks',{k:len(v) for k,v in examples.items()})
    print('key differences if each paired negative is a whole-clause denial and yard features are fixed',len(errors))
    print('IDs of sample I/O cases',sorted(examples['sample with indefinite I/O']))
    print('Directed yard IDs changed by a dog swimming',sorted(examples['dog_swims']))
    if '--list' in sys.argv:
        for name in ['E07','E15','indefinite I/O','swim_flip']:
            print(name, sorted(examples[name]))
    assert seen['study']==seen['review']==168 and seen['live']==10000
    if errors:
        print('IDs',errors)
        raise SystemExit(1)
